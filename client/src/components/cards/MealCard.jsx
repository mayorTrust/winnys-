import React from 'react';
import { Clock, Plus, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatNaira } from '../../utils/formatCurrency';

export function MealCard({ meal }) {
  const { addItem } = useCart();

  const handleOrder = () => {
    if (!meal.isAvailable) return;
    addItem({
      itemType: 'meal',
      itemId: meal._id,
      slug: meal.slug,
      name: meal.name,
      categoryName: meal.categoryName,
      price: meal.price,
      image: meal.image,
      unit: meal.preparationTime || 'Freshly prepared',
      maxStock: 50,
    });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-winnys-border bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card">
      <div className="relative aspect-[4/3] overflow-hidden bg-winnys-ivory">
        <img
          src={meal.image}
          alt={meal.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-winnys-charcoal shadow-subtle">
            {meal.categoryName}
          </span>
          {meal.isSample && (
            <span className="rounded-full bg-winnys-yellow/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-winnys-charcoal">
              Sample
            </span>
          )}
        </div>
        {!meal.isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/75 backdrop-blur-[1px]">
            <span className="rounded-full bg-winnys-charcoal px-3 py-1 text-xs font-semibold text-white">
              Currently Unavailable
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold leading-snug text-winnys-charcoal group-hover:text-winnys-red transition-colors">
            {meal.name}
          </h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-winnys-muted line-clamp-2">
          {meal.description}
        </p>

        {meal.preparationTime && (
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-winnys-muted">
            <Clock className="h-3.5 w-3.5 text-winnys-red" />
            <span>Prep time: {meal.preparationTime}</span>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-winnys-border/70 pt-4 mt-4">
          <span className="font-display text-lg font-bold text-winnys-charcoal">
            {formatNaira(meal.price)}
          </span>
          <button
            type="button"
            disabled={!meal.isAvailable}
            onClick={handleOrder}
            className="inline-flex items-center gap-1.5 rounded-full bg-winnys-red px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-winnys-red-dark active:scale-95 disabled:bg-winnys-border disabled:text-winnys-muted"
          >
            <UtensilsCrossed className="h-3.5 w-3.5" />
            <span>Add to Order</span>
            <Plus className="h-3 w-3" />
          </button>
        </div>
      </div>
    </article>
  );
}
