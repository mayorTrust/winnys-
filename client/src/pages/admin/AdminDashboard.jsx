import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  Package,
  UtensilsCrossed,
  AlertTriangle,
  MessageSquare,
  Banknote,
} from 'lucide-react';
import { api } from '../../services/api';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatNaira, formatDateShort } from '../../utils/formatCurrency';

export function AdminDashboard() {
  useDocumentTitle({ title: 'Admin Overview' });
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getDashboardSummary()
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message || 'Failed to load dashboard data'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="py-12 text-center text-sm text-winnys-muted">Loading overview...</div>;
  }

  if (error || !data) {
    return <div className="rounded-xl bg-winnys-red-soft p-4 text-sm text-winnys-red">{error}</div>;
  }

  const m = data.metrics;
  const statCards = [
    { label: 'Verified Sales', value: formatNaira(m.totalSalesRevenue), sub: `${m.paidOrders} paid orders`, icon: Banknote },
    { label: 'Total Orders', value: m.totalOrders, sub: `${m.pendingOrders} active / pending`, icon: ShoppingCart },
    { label: 'Mart Products', value: m.productCount, sub: `${m.lowStockCount} low-stock alerts`, icon: Package },
    { label: 'Menu Items', value: m.menuItemCount, sub: "Winny's Meals dishes", icon: UtensilsCrossed },
    { label: 'Open Enquiries', value: m.openEnquiriesCount, sub: 'Contact & catering', icon: MessageSquare },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-winnys-charcoal sm:text-3xl">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-winnys-muted">
          Live metrics computed from real orders, inventory, menu items, and enquiries.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-winnys-border bg-white p-5 shadow-subtle"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-winnys-muted">
                  {card.label}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-winnys-red-soft text-winnys-red">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 font-display text-2xl font-extrabold text-winnys-charcoal">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-winnys-muted">{card.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Recent Orders */}
        <div className="lg:col-span-7 rounded-2xl border border-winnys-border bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-winnys-charcoal">Recent Orders</h2>
            <Link to="/admin/orders" className="text-xs font-semibold text-winnys-red hover:underline">
              Manage Orders &rarr;
            </Link>
          </div>

          {data.recentOrders.length === 0 ? (
            <p className="mt-6 text-sm text-winnys-muted">No orders recorded yet.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-winnys-border text-xs uppercase text-winnys-muted">
                    <th className="py-2.5 pr-3">Order</th>
                    <th className="py-2.5 pr-3">Customer</th>
                    <th className="py-2.5 pr-3">Total</th>
                    <th className="py-2.5 pr-3">Payment</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-winnys-border">
                  {data.recentOrders.map((ord) => (
                    <tr key={ord._id}>
                      <td className="py-3 pr-3 font-mono text-xs font-semibold text-winnys-charcoal">
                        {ord.orderNumber}
                      </td>
                      <td className="py-3 pr-3 text-xs text-winnys-charcoal">
                        {ord.customerSnapshot?.fullName}
                      </td>
                      <td className="py-3 pr-3 font-semibold text-winnys-charcoal">
                        {formatNaira(ord.totalAmount)}
                      </td>
                      <td className="py-3 pr-3">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize ${
                            ord.paymentStatus === 'paid'
                              ? 'bg-emerald-50 text-emerald-700'
                              : ord.paymentStatus === 'failed'
                              ? 'bg-winnys-red-soft text-winnys-red'
                              : 'bg-winnys-yellow-soft text-winnys-charcoal'
                          }`}
                        >
                          {ord.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3 text-xs capitalize text-winnys-muted">
                        {ord.status.replace(/_/g, ' ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Low Stock Alerts */}
        <div className="lg:col-span-5 rounded-2xl border border-winnys-border bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-winnys-red" />
              <h2 className="font-display text-lg font-bold text-winnys-charcoal">
                Low-Stock Alerts
              </h2>
            </div>
            <Link to="/admin/products" className="text-xs font-semibold text-winnys-red hover:underline">
              Update Stock &rarr;
            </Link>
          </div>

          {data.lowStockProducts.length === 0 ? (
            <p className="mt-6 text-sm text-winnys-muted">All products are adequately stocked.</p>
          ) : (
            <ul className="mt-4 divide-y divide-winnys-border">
              {data.lowStockProducts.map((p) => (
                <li key={p._id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={p.thumbnail}
                      alt={p.name}
                      className="h-10 w-10 shrink-0 rounded-lg bg-winnys-ivory object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-winnys-charcoal">{p.name}</p>
                      <p className="text-xs text-winnys-muted">{p.categoryName}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-winnys-red-soft px-2.5 py-1 text-xs font-bold text-winnys-red">
                    {p.stock} left
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Recent Enquiries */}
      <div className="rounded-2xl border border-winnys-border bg-white p-6 shadow-subtle">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-winnys-charcoal">
            Recent Catering &amp; Customer Enquiries
          </h2>
          <Link to="/admin/enquiries" className="text-xs font-semibold text-winnys-red hover:underline">
            View All Enquiries &rarr;
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-winnys-muted">
              Catering Requests
            </p>
            {data.recentEnquiries.catering.length === 0 ? (
              <p className="mt-2 text-sm text-winnys-muted">No catering enquiries yet.</p>
            ) : (
              <ul className="mt-2 space-y-2">
                {data.recentEnquiries.catering.map((c) => (
                  <li key={c._id} className="rounded-xl bg-winnys-ivory/60 p-3 text-xs">
                    <div className="flex justify-between font-semibold text-winnys-charcoal">
                      <span>{c.fullName}</span>
                      <span>{formatDateShort(c.createdAt)}</span>
                    </div>
                    <p className="mt-0.5 text-winnys-muted capitalize">
                      {c.serviceType.replace(/_/g, ' ')} · Status: {c.status}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-winnys-muted">
              Contact Messages
            </p>
            {data.recentEnquiries.contact.length === 0 ? (
              <p className="mt-2 text-sm text-winnys-muted">No contact enquiries yet.</p>
            ) : (
              <ul className="mt-2 space-y-2">
                {data.recentEnquiries.contact.map((c) => (
                  <li key={c._id} className="rounded-xl bg-winnys-ivory/60 p-3 text-xs">
                    <div className="flex justify-between font-semibold text-winnys-charcoal">
                      <span>{c.fullName}</span>
                      <span>{formatDateShort(c.createdAt)}</span>
                    </div>
                    <p className="mt-0.5 truncate text-winnys-muted">
                      {c.subject} · Status: {c.status}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
