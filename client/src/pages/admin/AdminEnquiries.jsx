import React, { useEffect, useState, useCallback } from 'react';
import { api } from '../../services/api';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatDateShort } from '../../utils/formatCurrency';

export function AdminEnquiries() {
  useDocumentTitle({ title: 'Customer & Catering Enquiries' });
  const [tab, setTab] = useState('catering');
  const [catering, setCatering] = useState([]);
  const [contact, setContact] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getAdminEnquiries();
      setCatering(res.data?.catering || []);
      setContact(res.data?.contact || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const updateCateringStatus = async (id, status) => {
    const res = await api.updateCateringEnquiry(id, { status });
    setCatering((prev) => prev.map((item) => (item._id === id ? res.data : item)));
  };

  const updateContactStatus = async (id, status) => {
    const res = await api.updateContactEnquiry(id, { status });
    setContact((prev) => prev.map((item) => (item._id === id ? res.data : item)));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-winnys-charcoal">
          Enquiries &amp; Catering Requests
        </h1>
        <p className="text-sm text-winnys-muted">
          Review incoming catering quotes, bulk soup orders, and customer support messages.
        </p>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('catering')}
          className={`rounded-full px-4 py-2 text-xs font-semibold sm:text-sm ${
            tab === 'catering'
              ? 'bg-winnys-red text-white'
              : 'border border-winnys-border bg-white text-winnys-charcoal'
          }`}
        >
          Catering Requests ({catering.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('contact')}
          className={`rounded-full px-4 py-2 text-xs font-semibold sm:text-sm ${
            tab === 'contact'
              ? 'bg-winnys-red text-white'
              : 'border border-winnys-border bg-white text-winnys-charcoal'
          }`}
        >
          Contact Messages ({contact.length})
        </button>
      </div>

      {loading ? (
        <div className="rounded-2xl bg-white p-10 text-center text-sm text-winnys-muted">
          Loading enquiries...
        </div>
      ) : tab === 'catering' ? (
        <div className="space-y-4">
          {catering.length === 0 ? (
            <div className="rounded-2xl border border-winnys-border bg-white p-10 text-center text-sm text-winnys-muted">
              No catering enquiries submitted yet.
            </div>
          ) : (
            catering.map((item) => (
              <div
                key={item._id}
                className="rounded-2xl border border-winnys-border bg-white p-5 shadow-subtle"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-full bg-winnys-yellow-soft px-2.5 py-0.5 text-[11px] font-bold uppercase text-winnys-charcoal">
                      {item.serviceType.replace(/_/g, ' ')}
                    </span>
                    <h2 className="mt-2 font-display text-base font-bold text-winnys-charcoal">
                      {item.fullName} {item.organization ? `(${item.organization})` : ''}
                    </h2>
                    <p className="text-xs text-winnys-muted">
                      {item.enquiryNumber} · {item.email} · {item.phone} · Submitted{' '}
                      {formatDateShort(item.createdAt)}
                    </p>
                  </div>

                  <select
                    value={item.status}
                    onChange={(e) => updateCateringStatus(item._id, e.target.value)}
                    className="rounded-xl border border-winnys-border bg-white px-3 py-1.5 text-xs font-semibold capitalize"
                  >
                    {['new', 'contacted', 'quoted', 'confirmed', 'completed', 'archived'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-4 flex flex-wrap gap-4 text-xs text-winnys-muted">
                  {item.eventDate && <span>Date: <strong className="text-winnys-charcoal">{item.eventDate}</strong></span>}
                  {item.guestCount && <span>Guests/Bowls: <strong className="text-winnys-charcoal">{item.guestCount}</strong></span>}
                  {item.eventLocation && <span>Location: <strong className="text-winnys-charcoal">{item.eventLocation}</strong></span>}
                  {item.budgetRange && <span>Budget: <strong className="text-winnys-charcoal">{item.budgetRange}</strong></span>}
                </div>

                <p className="mt-3 rounded-xl bg-winnys-ivory/60 p-3.5 text-sm leading-relaxed text-winnys-charcoal">
                  {item.details}
                </p>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {contact.length === 0 ? (
            <div className="rounded-2xl border border-winnys-border bg-white p-10 text-center text-sm text-winnys-muted">
              No contact enquiries submitted yet.
            </div>
          ) : (
            contact.map((item) => (
              <div
                key={item._id}
                className="rounded-2xl border border-winnys-border bg-white p-5 shadow-subtle"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-full bg-winnys-ivory px-2.5 py-0.5 text-[11px] font-bold uppercase text-winnys-charcoal">
                      {item.enquiryType.replace(/_/g, ' ')}
                    </span>
                    <h2 className="mt-2 font-display text-base font-bold text-winnys-charcoal">
                      {item.subject}
                    </h2>
                    <p className="text-xs text-winnys-muted">
                      {item.enquiryNumber} · {item.fullName} · {item.email}{' '}
                      {item.phone ? `· ${item.phone}` : ''} · {formatDateShort(item.createdAt)}
                    </p>
                  </div>

                  <select
                    value={item.status}
                    onChange={(e) => updateContactStatus(item._id, e.target.value)}
                    className="rounded-xl border border-winnys-border bg-white px-3 py-1.5 text-xs font-semibold capitalize"
                  >
                    {['new', 'in_progress', 'resolved', 'archived'].map((s) => (
                      <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
                    ))}
                  </select>
                </div>

                <p className="mt-3 rounded-xl bg-winnys-ivory/60 p-3.5 text-sm leading-relaxed text-winnys-charcoal">
                  {item.message}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
