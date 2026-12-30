import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, Upload, X } from 'lucide-react';
import { api } from '../../services/api';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { MART_CATEGORIES } from '../../config/businessConfig';
import { formatNaira } from '../../utils/formatCurrency';
import { Button } from '../../components/buttons/Button';

const EMPTY_PRODUCT = {
  name: '',
  categoryName: 'Groceries',
  description: '',
  price: '',
  unit: 'Each',
  stock: 10,
  lowStockThreshold: 10,
  thumbnail: '/images/prod-rice.webp',
  isAvailable: true,
  isFeatured: false,
  isSample: false,
};

export function AdminProducts() {
  useDocumentTitle({ title: 'Manage Mart Products' });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getProducts({ limit: 100 });
      setProducts(res.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_PRODUCT);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      categoryName: p.categoryName,
      description: p.description,
      price: p.price,
      unit: p.unit || 'Each',
      stock: p.stock,
      lowStockThreshold: p.lowStockThreshold ?? 10,
      thumbnail: p.thumbnail,
      isAvailable: p.isAvailable,
      isFeatured: p.isFeatured,
      isSample: p.isSample,
    });
    setError('');
    setModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const res = await api.uploadImage(file);
      setForm((prev) => ({ ...prev, thumbnail: res.url }));
    } catch (err) {
      setError(err.message || 'Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        lowStockThreshold: Number(form.lowStockThreshold),
      };
      if (editingId) {
        await api.updateProduct(editingId, payload);
      } else {
        await api.createProduct(payload);
      }
      setModalOpen(false);
      await fetchProducts();
    } catch (err) {
      setError(err.message || 'Unable to save product');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete product "${name}"? This action cannot be undone.`)) return;
    await api.deleteProduct(id);
    await fetchProducts();
  };

  const selectableCategories = MART_CATEGORIES.filter((c) => c !== 'All');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-winnys-charcoal">
            Winnys Mart Products
          </h1>
          <p className="text-sm text-winnys-muted">
            Add, edit, price, upload photography, and manage stock across supermarket categories.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          <span>Add Product</span>
        </Button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-winnys-border bg-white shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-winnys-border bg-winnys-ivory/60 text-xs uppercase text-winnys-muted">
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-winnys-border">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-winnys-muted">
                    Loading products...
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id} className="hover:bg-winnys-ivory/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.thumbnail}
                          alt={p.name}
                          className="h-11 w-11 rounded-lg bg-winnys-ivory object-cover"
                        />
                        <div>
                          <p className="font-semibold text-winnys-charcoal">{p.name}</p>
                          <p className="text-xs text-winnys-muted">
                            {p.unit} {p.isSample ? '· Sample' : ''}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs font-medium text-winnys-charcoal">
                      {p.categoryName}
                    </td>
                    <td className="px-4 py-3 font-semibold text-winnys-charcoal">
                      {formatNaira(p.price)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          p.stock <= p.lowStockThreshold
                            ? 'bg-winnys-red-soft text-winnys-red'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {p.isAvailable ? 'Active' : 'Hidden'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          aria-label={`Edit ${p.name}`}
                          className="rounded-lg p-2 text-winnys-charcoal hover:bg-winnys-ivory"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p._id, p.name)}
                          aria-label={`Delete ${p.name}`}
                          className="rounded-lg p-2 text-winnys-red hover:bg-winnys-red-soft"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-elevated">
            <div className="flex items-center justify-between border-b border-winnys-border pb-4">
              <h2 className="font-display text-xl font-bold text-winnys-charcoal">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-winnys-muted hover:bg-winnys-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              {error && (
                <div className="rounded-xl bg-winnys-red-soft p-3 text-xs text-winnys-red">
                  {error}
                </div>
              )}

              <div>
                <label className="label-winnys">Product Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-winnys"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="label-winnys">Category *</label>
                  <select
                    value={form.categoryName}
                    onChange={(e) => setForm({ ...form, categoryName: e.target.value })}
                    className="input-winnys"
                  >
                    {selectableCategories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label-winnys">Unit / Size</label>
                  <input
                    type="text"
                    value={form.unit}
                    onChange={(e) => setForm({ ...form, unit: e.target.value })}
                    placeholder="e.g. 5kg Bag, 2L Bottle"
                    className="input-winnys"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="label-winnys">Price (NGN) *</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="input-winnys"
                  />
                </div>
                <div>
                  <label className="label-winnys">Stock Qty *</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="input-winnys"
                  />
                </div>
                <div>
                  <label className="label-winnys">Low-Stock Alert</label>
                  <input
                    type="number"
                    min="0"
                    value={form.lowStockThreshold}
                    onChange={(e) => setForm({ ...form, lowStockThreshold: e.target.value })}
                    className="input-winnys"
                  />
                </div>
              </div>

              <div>
                <label className="label-winnys">Product Image</label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={form.thumbnail}
                    onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
                    className="input-winnys flex-1"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-winnys-border px-3.5 py-3 text-xs font-semibold text-winnys-charcoal hover:bg-winnys-ivory">
                    <Upload className="h-4 w-4" />
                    <span>{uploading ? '...' : 'Upload'}</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div>
                <label className="label-winnys">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="input-winnys"
                />
              </div>

              <div className="flex flex-wrap gap-5 pt-1 text-xs font-medium text-winnys-charcoal">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isAvailable}
                    onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
                    className="accent-winnys-red"
                  />
                  <span>Available for sale</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                    className="accent-winnys-red"
                  />
                  <span>Featured on Homepage</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isSample}
                    onChange={(e) => setForm({ ...form, isSample: e.target.checked })}
                    className="accent-winnys-red"
                  />
                  <span>Mark as Sample Item</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Product'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
