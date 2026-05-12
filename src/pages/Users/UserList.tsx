import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../../components/ui/Badge/Badge';
import { ConfirmModal } from '../../components/ui/Modal/ConfirmModal';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '../../components/ui/Table/Table';
import type { User } from '../../types/user';
import { deleteUser, fetchUsers } from '../../services/users.service';
import { getApiErrorMessage } from '../../utils/apiError';
import styles from './Users.module.css';

export function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function confirmDelete() {
    if (!userToDelete) {
      return;
    }
    setDeleting(true);
    try {
      await deleteUser(userToDelete.id);
      setUsers((prev) => prev.filter((u) => u.id !== userToDelete.id));
      setUserToDelete(null);
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.status === 404) {
        await load();
        setUserToDelete(null);
        return;
      }
      window.alert(getApiErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      <div className={styles.toolbar}>
        <h1 className={styles.pageTitle}>Usuários</h1>
        <div className={styles.actions}>
          <Link className={styles.primaryAnchor} to="/users/new">
            Novo usuário
          </Link>
        </div>
      </div>

      {error ? <div className={styles.errorBanner}>{error}</div> : null}

      {loading ? (
        <p className={styles.meta}>Carregando…</p>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Nome</TableHeaderCell>
              <TableHeaderCell>CPF</TableHeaderCell>
              <TableHeaderCell>E-mail</TableHeaderCell>
              <TableHeaderCell>Idade</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Ações</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell>
                  <Link className={styles.linkButton} to={`/users/${u.id}`}>
                    {u.name}
                  </Link>
                  <div className={styles.meta}>
                    {(u.orders?.length ?? 0)} pedido(s)
                  </div>
                </TableCell>
                <TableCell>{u.cpf}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>{u.age}</TableCell>
                <TableCell>
                  <Badge active={u.active} />
                </TableCell>
                <TableCell>
                  <div className={styles.pillRow}>
                    <Link className={styles.linkButton} to={`/users/${u.id}/edit`}>
                      Editar
                    </Link>
                    <button
                      type="button"
                      className={`${styles.linkButton} ${styles.dangerLink}`}
                      onClick={() => setUserToDelete(u)}
                    >
                      Excluir
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <ConfirmModal
        open={userToDelete !== null}
        title="Excluir usuário"
        message={
          userToDelete ? (
            <>
              Remover o usuário <strong>{userToDelete.name}</strong>? Esta ação é
              uma exclusão lógica (o registro deixa de aparecer como ativo).
            </>
          ) : null
        }
        confirmText="Excluir"
        cancelText="Cancelar"
        confirmVariant="danger"
        loading={deleting}
        onCancel={() => {
          if (!deleting) {
            setUserToDelete(null);
          }
        }}
        onConfirm={() => void confirmDelete()}
      />
    </div>
  );
}
