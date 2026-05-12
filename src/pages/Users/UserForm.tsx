import axios from 'axios';
import { type FormEvent, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button/Button';
import { Input } from '../../components/ui/Input/Input';
import { ConfirmModal } from '../../components/ui/Modal/ConfirmModal';
import {
  createUser,
  fetchUserById,
  updateUser,
} from '../../services/users.service';
import type { CreateUserDTO, UpdateUserDTO } from '../../types/user';
import { getApiErrorMessage } from '../../utils/apiError';
import styles from './Users.module.css';

export type UserFormVariant = 'default' | 'public';

interface UserFormProps {
  variant?: UserFormVariant;
}

export function UserForm({ variant = 'default' }: UserFormProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isPublic = variant === 'public';
  const isEdit = Boolean(id) && !isPublic;

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveConfirmOpen, setSaveConfirmOpen] = useState(false);

  const [cpf, setCpf] = useState('');
  const [rg, setRg] = useState('');
  const [name, setName] = useState('');
  const [ageStr, setAgeStr] = useState('');
  const [email, setEmail] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (!isEdit || !id) {
      return;
    }

    const userId = id;

    let cancelled = false;

    async function run() {
      setLoading(true);
      setError(null);
      try {
        const u = await fetchUserById(userId);
        if (cancelled) {
          return;
        }
        setCpf(u.cpf);
        setRg(u.rg);
        setName(u.name);
        setAgeStr(String(u.age));
        setEmail(u.email);
        setLogin(u.login);
        setPassword('');
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getApiErrorMessage(err));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [id, isEdit]);

  const title = useMemo(() => {
    if (isPublic) {
      return 'Criar conta';
    }
    return isEdit ? 'Editar usuário' : 'Novo usuário';
  }, [isEdit, isPublic]);

  function validate(): string | null {
    if (!/^\d{11}$/.test(cpf)) {
      return 'CPF deve ter 11 dígitos numéricos.';
    }
    if (!rg.trim()) {
      return 'RG é obrigatório.';
    }
    if (name.trim().length < 3) {
      return 'Nome deve ter ao menos 3 caracteres.';
    }

    const age = Number(ageStr);
    if (!Number.isFinite(age) || !Number.isInteger(age) || age < 0 || age > 150) {
      return 'Idade inválida.';
    }

    if (!email.includes('@')) {
      return 'E-mail inválido.';
    }

    if (login.trim().length < 3) {
      return 'Login deve ter ao menos 3 caracteres.';
    }

    if (!isEdit) {
      if (password.length < 6) {
        return 'Senha deve ter ao menos 6 caracteres.';
      }
    } else if (password.length > 0 && password.length < 6) {
      return 'Senha deve ter ao menos 6 caracteres.';
    }

    return null;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    setError(null);
    setSaveConfirmOpen(true);
  }

  async function executeSave() {
    setSaving(true);
    setError(null);

    const age = Number(ageStr);

    try {
      if (!isEdit) {
        const payload: CreateUserDTO = {
          cpf,
          rg: rg.trim(),
          name: name.trim(),
          age,
          email: email.trim(),
          login: login.trim(),
          password,
        };
        const created = await createUser(payload);
        if (isPublic) {
          navigate('/login', {
            replace: true,
            state: {
              registeredMessage:
                'Conta criada com sucesso. Faça login com seu usuário e senha.',
            },
          });
          return;
        }
        navigate(`/users/${created.id}`);
        return;
      }

      if (!id) {
        setError('ID inválido.');
        return;
      }

      const payload: UpdateUserDTO = {
        cpf,
        rg: rg.trim(),
        name: name.trim(),
        age,
        email: email.trim(),
        login: login.trim(),
      };

      if (password.trim()) {
        payload.password = password;
      }

      await updateUser(id, payload);
      navigate(`/users/${id}`);
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.status === 409) {
        setError(getApiErrorMessage(err));
      } else {
        setError(getApiErrorMessage(err));
      }
    } finally {
      setSaving(false);
      setSaveConfirmOpen(false);
    }
  }

  function handleCancel() {
    navigate(isPublic ? '/login' : '/users');
  }

  const submitLabel = () => {
    if (saving) {
      return isPublic ? 'Cadastrando…' : 'Salvando…';
    }
    if (isPublic) {
      return 'Cadastrar';
    }
    return 'Salvar';
  };

  const saveConfirmCopy = useMemo(() => {
    if (isPublic) {
      return {
        title: 'Confirmar cadastro',
        message:
          'Deseja criar a conta com os dados informados? Você poderá fazer login em seguida.',
        confirmText: 'Cadastrar',
      };
    }
    if (isEdit) {
      return {
        title: 'Confirmar alterações',
        message: 'Salvar as alterações neste usuário?',
        confirmText: 'Salvar',
      };
    }
    return {
      title: 'Confirmar novo usuário',
      message: 'Cadastrar este usuário no sistema?',
      confirmText: 'Salvar',
    };
  }, [isEdit, isPublic]);

  return (
    <div>
      <div className={styles.toolbar}>
        <h1 className={styles.pageTitle}>{title}</h1>
        <div className={styles.actions}>
          <Button variant="ghost" type="button" onClick={handleCancel}>
            {isPublic ? 'Voltar ao login' : 'Cancelar'}
          </Button>
        </div>
      </div>

      {isPublic ? (
        <p className={styles.meta}>
          Cadastro público: após criar a conta, você será direcionado para o login.
        </p>
      ) : null}

      {error ? <div className={styles.errorBanner}>{error}</div> : null}

      {loading ? (
        <p className={styles.meta}>Carregando…</p>
      ) : (
        <div className={styles.panel}>
          <form className={styles.formGrid} onSubmit={handleSubmit}>
            <Input
              label="CPF"
              name="cpf"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              placeholder="11 dígitos, somente números"
            />
            <Input
              label="RG"
              name="rg"
              value={rg}
              onChange={(e) => setRg(e.target.value)}
              placeholder="Ex.: MG1234567"
            />
            <Input
              label="Nome"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome completo"
            />
            <Input
              label="Idade"
              name="age"
              inputMode="numeric"
              value={ageStr}
              onChange={(e) => setAgeStr(e.target.value)}
              placeholder="Ex.: 28"
            />
            <Input
              label="E-mail"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nome@exemplo.com"
            />
            <Input
              label="Login"
              name="login"
              autoComplete="username"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              placeholder="Usuário para acesso (mín. 3 caracteres)"
            />
            <Input
              label={isEdit ? 'Senha (opcional)' : 'Senha'}
              name="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={
                isEdit
                  ? 'Deixe em branco para manter a senha atual'
                  : 'Mínimo 6 caracteres'
              }
            />

            <div className={styles.formActions}>
              <Button type="submit" variant="primary" disabled={saving || saveConfirmOpen}>
                {submitLabel()}
              </Button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={saveConfirmOpen}
        title={saveConfirmCopy.title}
        message={saveConfirmCopy.message}
        confirmText={saveConfirmCopy.confirmText}
        cancelText="Cancelar"
        confirmVariant="primary"
        loading={saving}
        onCancel={() => {
          if (!saving) {
            setSaveConfirmOpen(false);
          }
        }}
        onConfirm={() => void executeSave()}
      />
    </div>
  );
}
