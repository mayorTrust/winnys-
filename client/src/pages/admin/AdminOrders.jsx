import React, { useEffect, useState, useCallback } from 'react';
import { Eye, X } from 'lucide-react';
import { api } from '../../services/api';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatNaira, formatDateShort } from '../../utils/formatCurrency';

const ORDER_STATUSES = [
  'pending',
  'confirmed',
  'preparing',
  'ready',
  'out_for_delivery',
  'delivered',
  'completed',
  'cancelled',
];

export function AdminOrders() {
  useDocumentTitle({ title: 'Manage Orders' });
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getAdminOrders({ status: statusFilter });
      setOrders(res.data || []);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleStatusChange = async (orderId, updates) => {
    const res = await api.updateOrderStatus(orderId, updates);
    setOrders((prev) => prev.map((o) => (o._id === orderId ? res.data : o)));
    if (selectedOrder?._id === orderId) setSelectedOrder(res.data);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-winnys-charcoal">Order Management</h1>
          <p className="text-sm text-winnys-muted">
            Track Winnys Mart &amp; Winny&apos;s Meals orders, payment verification, and fulfillment.
          </p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter orders by status"
          className="rounded-xl border border-winnys-border bg-white px-4 py-2.5 text-sm font-medium text-winnys-charcoal"
        >
          <option value="all">All Statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s} className="capitalize">
              {s.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-winnys-border bg-white shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-winnys-border bg-winnys-ivory/60 text-xs uppercase text-winnys-muted">
                <th className="px-4 py-3">Order #</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Order Status</th>
                <th className="px-4 py-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-winnys-border">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-winnys-muted">
                    Loading orders...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-winnys-muted">
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders.map((ord) => (
                  <tr key={ord._id} className="hover:bg-winnys-ivory/30">
                    <td className="px-4 py-3">
                      <p className="font-mono text-xs font-bold text-winnys-charcoal">
                        {ord.orderNumber}
                      </p>
                      <p className="text-[11px] text-winnys-muted">
                        {formatDateShort(ord.createdAt)}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-winnys-charcoal">
                        {ord.customerSnapshot?.fullName}
                      </p>
                      <p className="text-xs text-winnys-muted">{ord.customerSnapshot?.phone}</p>
                    </td>
                    <td className="px-4 py-3 text-xs capitalize">
                      <span className="font-medium text-winnys-charcoal">{ord.division}</span>
                      <span className="block text-winnys-muted">{ord.fulfillmentType}</span>
                    </td>
                    <td className="px-4 py-3 font-bold text-winnys-charcoal">
                      {formatNaira(ord.totalAmount)}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={ord.paymentStatus}
                        onChange={(e) =>
                          handleStatusChange(ord._id, { paymentStatus: e.target.value })
                        }
                        className="rounded-lg border border-winnys-border bg-white px-2 py-1 text-xs font-semibold capitalize"
                      >
                        {['pending', 'paid', 'failed', 'refunded'].map((ps) => (
                          <option key={ps} value={ps}>{ps}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={ord.status}
                        onChange={(e) => handleStatusChange(ord._id, { status: e.target.value })}
                        className="rounded-lg border border-winnys-border bg-white px-2 py-1 text-xs font-semibold capitalize"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>{st.replace(/_/g, ' ')}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(ord)}
                        className="inline-flex items-center gap-1 rounded-lg border border-winnys-border px-2.5 py-1.5 text-xs font-semibold text-winnys-charcoal hover:bg-winnys-ivory"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-elevated">
            <div className="flex items-center justify-between border-b border-winnys-border pb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-winnys-charcoal">
                  Order {selectedOrder.orderNumber}
                </h2>
                <p className="text-xs text-winnys-muted">
                  Ref: {selectedOrder.paymentReference} · {formatDateShort(selectedOrder.createdAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-1.5 text-winnys-muted hover:bg-winnys-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm">
              <div className="rounded-xl bg-winnys-ivory/60 p-4 space-y-1">
                <p className="font-semibold text-winnys-charcoal">
                  {selectedOrder.customerSnapshot?.fullName}
                </p>
                <p className="text-xs text-winnys-muted">
                  {selectedOrder.customerSnapshot?.email} · {selectedOrder.customerSnapshot?.phone}
                </p>
                <p className="text-xs capitalize text-winnys-charcoal">
                  Fulfillment: <strong>{selectedOrder.fulfillmentType}</strong>
                </p>
                {selectedOrder.deliveryAddress && (
                  <p className="text-xs text-winnys-muted">
                    Address: {selectedOrder.deliveryAddress}
                  </p>
                )}
                {selectedOrder.deliveryNotes && (
                  <p className="text-xs text-winnys-muted">Notes: {selectedOrder.deliveryNotes}</p>
                )}
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-winnys-muted">
                  Ordered Items
                </p>
                <ul className="mt-2 divide-y divide-winnys-border">
                  {selectedOrder.items.map((item, i) => (
                    <li key={i} className="flex justify-between py-2 text-xs">
                      <span>
                        {item.quantity}x <strong>{item.name}</strong> ({item.itemType})
                      </span>
                      <span className="font-semibold">{formatNaira(item.lineTotal)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-winnys-border pt-3 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-winnys-muted">Subtotal</span>
                  <span>{formatNaira(selectedOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-winnys-muted">Delivery Fee</span>
                  <span>{formatNaira(selectedOrder.deliveryFee)}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-winnys-charcoal pt-1">
                  <span>Total</span>
                  <span>{formatNaira(selectedOrder.totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
