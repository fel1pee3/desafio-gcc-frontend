import axios from 'axios';
import { type FormEvent, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button/Button';
import { Input } from '../../components/ui/Input/Input';
import { ConfirmModal } from '../../components/ui/Modal/ConfirmModal';
import {
  createOrder,
  fetchOrderById,
  updateOrder,
} from '../../services/orders.service';
import { fetchUsers } from '../../services/users.service';
import type { OrderWithUser } from '../../types/order';
import type { User } from '../../types/user';
import { getApiErrorMessage } from '../../utils/apiError';
import styles from './Orders.module.css';

function orderUserToListUser(ou: OrderWithUser['user']): User {
  return {
    ...ou,
    orders: undefined,
  };
}

export function OrderForm() {
  const navigate = useNavigate();
  const { id: routeOrderId } = useParams<{ id: string }>();
  const isEdit = Boolean(routeOrderId);

  const [users, setUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingOrder, setLoadingOrder] = useState(isEdit);
  const [loadedOrder, setLoadedOrder] = useState<OrderWithUser | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [userId, setUserId] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function run() {
      setLoadingUsers(true);
      setError(null);
      try {
        const data = await fetchUsers();
        if (!cancelled) {
          setUsers(data);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getApiErrorMessage(err));
        }
      } finally {
        if (!cancelled) {
          setLoadingUsers(false);
        }
      }
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isEdit || !routeOrderId) {
      setLoadingOrder(false);
      setLoadedOrder(null);
      return;
    }

    const orderId = routeOrderId;

    let cancelled = false;

    async function run() {
      setLoadingOrder(true);
      setError(null);
      try {
        const order = await fetchOrderById(orderId);
        if (cancelled) {
          return;
        }
        setLoadedOrder(order);
        setUserId(order.userId);
        setDescription(order.description);
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getApiErrorMessage(err));
          setLoadedOrder(null);
        }
      } finally {
        if (!cancelled) {
          setLoadingOrder(false);
        }
      }
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [isEdit, routeOrderId]);

  useEffect(() => {
    if (isEdit || loadingUsers || users.length === 0) {
      return;
    }
    setUserId((prev) => prev || users[0]?.id || '');
  }, [isEdit, loadingUsers, users]);

  const usersForSelect = useMemo(() => {
    if (!loadedOrder) {
      return users;
    }
    if (users.some((u) => u.id === loadedOrder.userId)) {
      return users;
    }
    return [orderUserToListUser(loadedOrder.user), ...users];
  }, [users, loadedOrder]);

  const selectedUser = useMemo(
    () => usersForSelect.find((u) => u.id === userId),
    [usersForSelect, userId],
  );

  const initialLoading = loadingUsers || (isEdit && loadingOrder);

  const showForm =
    !initialLoading &&
    ((!isEdit && users.length > 0) || (isEdit && loadedOrder !== null));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmed = description.trim();
    if (!userId) {
      setError('Selecione um usuário.');
      return;
    }
    if (trimmed.length < 3) {
      setError('Descrição deve ter ao menos 3 caracteres.');
      return;
    }

    setConfirmOpen(true);
  }

  async function executeSave() {
    const trimmed = description.trim();
    setSaving(true);
    setError(null);
    try {
      if (isEdit && routeOrderId) {
        await updateOrder(routeOrderId, {
          userId,
          description: trimmed,
        });
        navigate('/orders');
        return;
      }
      await createOrder({ userId, description: trimmed });
      navigate('/orders');
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.status === 404) {
        setError(getApiErrorMessage(err));
      } else {
        setError(getApiErrorMessage(err));
      }
    } finally {
      setSaving(false);
      setConfirmOpen(false);
    }
  }

  const confirmTitle = isEdit ? 'Confirmar alterações' : 'Confirmar pedido';
  const confirmMessage = isEdit ? (
    <>
      Salvar alterações neste pedido — usuário{' '}
      <strong>{selectedUser?.name ?? '—'}</strong>
      {selectedUser ? ` (${selectedUser.login})` : null}, descrição:{' '}
      <strong>{description.trim()}</strong>?
    </>
  ) : (
    <>
      Criar pedido para{' '}
      <strong>{selectedUser?.name ?? 'o usuário selecionado'}</strong>
      {selectedUser ? ` (${selectedUser.login})` : null} com a descrição:{' '}
      <strong>{description.trim()}</strong>?
    </>
  );
  const confirmCta = isEdit ? 'Salvar alterações' : 'Criar pedido';
  const submitLabel = saving
    ? 'Salvando…'
    : isEdit
      ? 'Salvar'
      : 'Criar pedido';

  return (
    <div>
      <div className={styles.toolbar}>
        <h1 className={styles.pageTitle}>
          {isEdit ? 'Editar pedido' : 'Novo pedido'}
        </h1>
        <div className={styles.actions}>
          <Button variant="ghost" type="button" onClick={() => navigate('/orders')}>
            Voltar
          </Button>
        </div>
      </div>

      {error ? <div className={styles.errorBanner}>{error}</div> : null}

      {initialLoading ? (
        <p className={styles.meta}>Carregando…</p>
      ) : isEdit && !loadedOrder ? (
        <p className={styles.meta}>
          Pedido não encontrado ou você não tem permissão para editá-lo.
        </p>
      ) : !isEdit && users.length === 0 ? (
        <p className={styles.meta}>
          Não há usuários ativos para vincular. Cadastre um usuário primeiro.
        </p>
      ) : null}

      {showForm ? (
        <div className={styles.panel}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="userId">
                Usuário
              </label>
              <select
                id="userId"
                className={styles.select}
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                aria-label="Cliente do pedido"
                title="Selecione o cliente"
              >
                {usersForSelect.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.login})
                    {!u.active ? ' — inativo' : ''}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Descrição"
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex.: Headset gamer, mouse sem fio… (mín. 3 caracteres)"
            />

            <Button type="submit" variant="primary" disabled={saving || confirmOpen}>
              {submitLabel}
            </Button>
          </form>
        </div>
      ) : null}

      <ConfirmModal
        open={confirmOpen}
        title={confirmTitle}
        message={confirmMessage}
        confirmText={confirmCta}
        cancelText="Cancelar"
        confirmVariant="primary"
        loading={saving}
        onCancel={() => {
          if (!saving) {
            setConfirmOpen(false);
          }
        }}
        onConfirm={() => void executeSave()}
      />
    </div>
  );
}
