import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ConfirmModal } from '../../components/ui/Modal/ConfirmModal';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '../../components/ui/Table/Table';
import type { OrderWithUser } from '../../types/order';
import { deleteOrder, fetchOrders } from '../../services/orders.service';
import { formatDate } from '../../utils/formatDate';
import { getApiErrorMessage } from '../../utils/apiError';
import styles from './Orders.module.css';

export function OrderList() {
  const [orders, setOrders] = useState<OrderWithUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [orderToDelete, setOrderToDelete] = useState<OrderWithUser | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchOrders();
      setOrders(data);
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
    if (!orderToDelete) {
      return;
    }
    setDeleting(true);
    try {
      await deleteOrder(orderToDelete.id);
      setOrders((prev) => prev.filter((o) => o.id !== orderToDelete.id));
      setOrderToDelete(null);
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.status === 404) {
        await load();
        setOrderToDelete(null);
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
        <h1 className={styles.pageTitle}>Pedidos</h1>
        <div className={styles.actions}>
          <Link className={styles.primaryAnchor} to="/orders/new">
            Novo pedido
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
              <TableHeaderCell>Descrição</TableHeaderCell>
              <TableHeaderCell>Usuário</TableHeaderCell>
              <TableHeaderCell>Data</TableHeaderCell>
              <TableHeaderCell>Ações</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((o) => (
              <TableRow key={o.id}>
                <TableCell>{o.description}</TableCell>
                <TableCell>{o.user.name}</TableCell>
                <TableCell>{formatDate(o.createdAt)}</TableCell>
                <TableCell>
                  <div className={styles.pillRow}>
                    <Link className={styles.linkButton} to={`/orders/${o.id}/edit`}>
                      Editar
                    </Link>
                    <button
                      type="button"
                      className={`${styles.linkButton} ${styles.dangerLink}`}
                      onClick={() => setOrderToDelete(o)}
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
        open={orderToDelete !== null}
        title="Excluir pedido"
        message={
          orderToDelete ? (
            <>
              Excluir permanentemente o pedido{' '}
              <strong>{orderToDelete.description}</strong> de{' '}
              <strong>{orderToDelete.user.name}</strong>? Esta ação não pode ser
              desfeita.
            </>
          ) : null
        }
        confirmText="Excluir"
        cancelText="Cancelar"
        confirmVariant="danger"
        loading={deleting}
        onCancel={() => {
          if (!deleting) {
            setOrderToDelete(null);
          }
        }}
        onConfirm={() => void confirmDelete()}
      />
    </div>
  );
}
