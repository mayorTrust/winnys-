import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, Upload, X } from 'lucide-react';
import { api } from '../../services/api';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { MEALS_CATEGORIES } from '../../config/businessConfig';
import { formatNaira } from '../../utils/formatCurrency';
import { Button } from '../../components/buttons/Button';

const EMPTY_MEAL = {
  name: '',
  categoryName: 'African Cuisine',
  description: '',
  price: '',
  preparationTime: '20–25 mins',
  image: '/images/food-african.webp',
  isAvailable: true,
  isFeatured: false,
  isSample: false,
};

export function AdminMeals() {
  useDocumentTitle({ title: "Manage Winny's Meals Menu" });
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_MEAL);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const fetchMeals = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getMenuItems();
      setMeals(res.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMeals();
  }, [fetchMeals]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_MEAL);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (m) => {
    setEditingId(m._id);
    setForm({
      name: m.name,
      categoryName: m.categoryName,
      description: m.description,
      price: m.price,
      preparationTime: m.preparationTime || '20–25 mins',
      image: m.image,
      isAvailable: m.isAvailable,
      isFeatured: m.isFeatured,
      isSample: m.isSample,
    });
    setError('');
    setModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await api.uploadImage(file);
      setForm((prev) => ({ ...prev, image: res.url }));
    } catch (err) {
      setError(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = { ...form, price: Number(form.price) };
      if (editingId) await api.updateMenuItem(editingId, payload);
      else await api.createMenuItem(payload);
      setModalOpen(false);
      await fetchMeals();
    } catch (err) {
      setError(err.message || 'Unable to save menu item');
    } finally {
      setSaving(false);
    }
  };

  const toggleAvailability = async (meal) => {
    await api.updateMenuItem(meal._id, { isAvailable: !meal.isAvailable });
    await fetchMeals();
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete menu item "${name}"?`)) return;
    await api.deleteMenuItem(id);
    await fetchMeals();
  };

  const selectableCategories = MEALS_CATEGORIES.filter((c) => c !== 'All');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-winnys-charcoal">
            Winny&apos;s Meals Menu Management
          </h1>
          <p className="text-sm text-winnys-muted">
            Add dishes, update prices, upload food photography, and toggle daily availability.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          <span>Add Menu Item</span>
        </Button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-winnys-border bg-white shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-winnys-border bg-winnys-ivory/60 text-xs uppercase text-winnys-muted">
                <th className="px-4 py-3">Meal</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Availability</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-winnys-border">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-winnys-muted">
                    Loading menu...
                  </td>
                </tr>
              ) : (
                meals.map((m) => (
                  <tr key={m._id} className="hover:bg-winnys-ivory/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={m.image}
                          alt={m.name}
                          className="h-11 w-14 rounded-lg bg-winnys-ivory object-cover"
                        />
                        <div>
                          <p className="font-semibold text-winnys-charcoal">{m.name}</p>
                          <p className="text-xs text-winnys-muted">
                            {m.preparationTime} {m.isSample ? '· Sample' : ''}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs font-medium text-winnys-charcoal">
                      {m.categoryName}
                    </td>
                    <td className="px-4 py-3 font-semibold text-winnys-charcoal">
                      {formatNaira(m.price)}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleAvailability(m)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                          m.isAvailable
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            : 'bg-winnys-ivory text-winnys-muted hover:bg-winnys-border'
                        }`}
                      >
                        {m.isAvailable ? 'Available' : 'Unavailable'}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(m)}
                          aria-label={`Edit ${m.name}`}
                          className="rounded-lg p-2 text-winnys-charcoal hover:bg-winnys-ivory"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(m._id, m.name)}
                          aria-label={`Delete ${m.name}`}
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-elevated">
            <div className="flex items-center justify-between border-b border-winnys-border pb-4">
              <h2 className="font-display text-xl font-bold text-winnys-charcoal">
                {editingId ? 'Edit Menu Item' : 'Add New Menu Item'}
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
                <label className="label-winnys">Meal Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-winnys"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
                  <label className="label-winnys">Prep Time</label>
                  <input
                    type="text"
                    value={form.preparationTime}
                    onChange={(e) => setForm({ ...form, preparationTime: e.target.value })}
                    className="input-winnys"
                  />
                </div>
              </div>

              <div>
                <label className="label-winnys">Food Photograph</label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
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
                  <span>Available today</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                    className="accent-winnys-red"
                  />
                  <span>Featured dish</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isSample}
                    onChange={(e) => setForm({ ...form, isSample: e.target.checked })}
                    className="accent-winnys-red"
                  />
                  <span>Sample Menu Item</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Meal'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
