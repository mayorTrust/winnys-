import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatNaira } from '../../utils/formatCurrency';

export function ProductCard({ product }) {
  const { addItem } = useCart();
  const inStock = product.isAvailable && product.stock > 0;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!inStock) return;
    addItem({
      itemType: 'product',
      itemId: product._id,
      slug: product.slug,
      name: product.name,
      categoryName: product.categoryName,
      price: product.price,
      image: product.thumbnail,
      unit: product.unit,
      maxStock: product.stock,
    });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-winnys-border bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card">
      <Link
        to={`/mart/products/${product.slug}`}
        className="relative aspect-square overflow-hidden bg-winnys-ivory"
      >
        <img
          src={product.thumbnail}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-winnys-charcoal shadow-subtle">
            {product.categoryName}
          </span>
          {product.isSample && (
            <span className="rounded-full bg-winnys-yellow/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-winnys-charcoal">
              Sample
            </span>
          )}
        </div>
        {!inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/75 backdrop-blur-[1px]">
            <span className="rounded-full bg-winnys-charcoal px-3 py-1 text-xs font-semibold text-white">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Link to={`/mart/products/${product.slug}`} className="block">
          <h3 className="font-display text-base font-bold leading-snug text-winnys-charcoal transition-colors group-hover:text-winnys-red line-clamp-2">
            {product.name}
          </h3>
        </Link>
        {product.unit && (
          <p className="mt-1 text-xs text-winnys-muted">{product.unit}</p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <div>
            <p className="font-display text-lg font-bold text-winnys-charcoal">
              {formatNaira(product.price)}
            </p>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <p className="text-xs text-winnys-muted line-through">
                {formatNaira(product.compareAtPrice)}
              </p>
            )}
          </div>

          <button
            type="button"
            disabled={!inStock}
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex items-center gap-1.5 rounded-full bg-winnys-red px-3.5 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-winnys-red-dark active:scale-95 disabled:bg-winnys-border disabled:text-winnys-muted"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Add</span>
            <Plus className="h-3 w-3" />
          </button>
        </div>
      </div>
    </article>
  );
}
