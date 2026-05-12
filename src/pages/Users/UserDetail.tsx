import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button/Button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '../../components/ui/Table/Table';
import type { User } from '../../types/user';
import { fetchUserById } from '../../services/users.service';
import { formatDate } from '../../utils/formatDate';
import { getApiErrorMessage } from '../../utils/apiError';
import styles from './Users.module.css';

export function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError('ID inválido.');
      setLoading(false);
      return;
    }

    const userId = id;

    let cancelled = false;
    async function run() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchUserById(userId);
        if (!cancelled) {
          setUser(data);
        }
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
  }, [id]);

  return (
    <div>
      <div className={styles.toolbar}>
        <div>
          <h1 className={styles.pageTitle}>Detalhes do usuário</h1>
          <p className={styles.meta}>ID: {id}</p>
        </div>
        <div className={styles.actions}>
          <Button variant="ghost" type="button" onClick={() => navigate(-1)}>
            Voltar
          </Button>
          <Link className={styles.primaryAnchor} to={`/users/${id}/edit`}>
            Editar
          </Link>
        </div>
      </div>

      {error ? <div className={styles.errorBanner}>{error}</div> : null}

      {loading ? (
        <p className={styles.meta}>Carregando…</p>
      ) : user ? (
        <>
          <div className={styles.grid}>
            <div className={styles.panel}>
              <h2 className={styles.panelTitle}>Cadastro</h2>
              <div className={styles.kv}>
                <div>
                  <div className={styles.k}>Nome</div>
                  <div className={styles.v}>{user.name}</div>
                </div>
                <div>
                  <div className={styles.k}>CPF</div>
                  <div className={styles.v}>{user.cpf}</div>
                </div>
                <div>
                  <div className={styles.k}>RG</div>
                  <div className={styles.v}>{user.rg}</div>
                </div>
                <div>
                  <div className={styles.k}>Idade</div>
                  <div className={styles.v}>{user.age}</div>
                </div>
                <div>
                  <div className={styles.k}>E-mail</div>
                  <div className={styles.v}>{user.email}</div>
                </div>
                <div>
                  <div className={styles.k}>Login</div>
                  <div className={styles.v}>{user.login}</div>
                </div>
              </div>
            </div>
            <div className={styles.panel}>
              <h2 className={styles.panelTitle}>Metadados</h2>
              <div className={styles.kv}>
                <div>
                  <div className={styles.k}>Ativo</div>
                  <div className={styles.v}>{user.active ? 'Sim' : 'Não'}</div>
                </div>
                <div>
                  <div className={styles.k}>Criado em</div>
                  <div className={styles.v}>{formatDate(user.createdAt)}</div>
                </div>
                <div>
                  <div className={styles.k}>Atualizado em</div>
                  <div className={styles.v}>{formatDate(user.updatedAt)}</div>
                </div>
              </div>
            </div>
          </div>

          <h2 className={styles.sectionTitle}>Pedidos</h2>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Descrição</TableHeaderCell>
                <TableHeaderCell>Criado em</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(user.orders ?? []).length === 0 ? (
                <TableRow>
                  <TableCell colSpan={2}>Nenhum pedido.</TableCell>
                </TableRow>
              ) : (
                (user.orders ?? []).map((o) => (
                  <TableRow key={o.id}>
                    <TableCell>{o.description}</TableCell>
                    <TableCell>{formatDate(o.createdAt)}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </>
      ) : (
        <p className={styles.meta}>Usuário não encontrado.</p>
      )}
    </div>
  );
}
