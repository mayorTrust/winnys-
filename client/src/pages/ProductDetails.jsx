import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingBag, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import { formatNaira } from '../utils/formatCurrency';
import { PageTransition } from '../components/common/MotionPrimitives';
import { Button } from '../components/buttons/Button';
import { ProductCard } from '../components/cards/ProductCard';
import { WhatsAppActionLink } from '../components/common/WhatsAppButton';

export function ProductDetails() {
  const { idOrSlug } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useDocumentTitle({
    title: product ? `${product.name} — Winnys Mart` : 'Product Details — Winnys Mart',
    description: product?.shortDescription || product?.description,
  });

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setQuantity(1);

    api
      .getProduct(idOrSlug)
      .then((res) => {
        if (!active) return;
        setProduct(res.data);
        setRelated(res.related || []);
        setActiveImage(res.data.images?.[0] || res.data.thumbnail);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Product not found');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [idOrSlug]);

  if (loading) {
    return (
      <div className="container-winnys py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-3xl bg-winnys-ivory" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 animate-pulse rounded bg-winnys-ivory" />
            <div className="h-6 w-1/3 animate-pulse rounded bg-winnys-ivory" />
            <div className="h-28 animate-pulse rounded bg-winnys-ivory" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container-winnys py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-winnys-charcoal">Product Not Found</h1>
        <p className="mt-2 text-sm text-winnys-muted">{error}</p>
        <Button to="/mart/products" variant="primary" className="mt-6">
          Back to Winnys Mart Catalogue
        </Button>
      </div>
    );
  }

  const gallery = product.images?.length ? product.images : [product.thumbnail];
  const inStock = product.isAvailable && product.stock > 0;

  const handleAddToCart = () => {
    if (!inStock) return;
    addItem(
      {
        itemType: 'product',
        itemId: product._id,
        slug: product.slug,
        name: product.name,
        categoryName: product.categoryName,
        price: product.price,
        image: product.thumbnail,
        unit: product.unit,
        maxStock: product.stock,
      },
      quantity
    );
  };

  return (
    <PageTransition>
      <section className="py-10 sm:py-16 bg-white">
        <div className="container-winnys">
          <Link
            to="/mart/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-winnys-muted hover:text-winnys-red transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Winnys Mart Catalogue</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Image Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="overflow-hidden rounded-3xl border border-winnys-border bg-winnys-ivory">
                <img
                  src={activeImage || product.thumbnail}
                  alt={product.name}
                  className="aspect-square w-full object-cover"
                />
              </div>
              {gallery.length > 1 && (
                <div className="flex gap-3 overflow-x-auto">
                  {gallery.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setActiveImage(img)}
                      className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                        activeImage === img ? 'border-winnys-red' : 'border-winnys-border'
                      }`}
                    >
                      <img src={img} alt={`${product.name} view ${i + 1}`} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-winnys-ivory px-3 py-1 text-xs font-semibold text-winnys-charcoal">
                  {product.categoryName}
                </span>
                {product.isSample && (
                  <span className="rounded-full bg-winnys-yellow px-3 py-1 text-xs font-bold text-winnys-charcoal">
                    Editable Sample Product
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-winnys-charcoal sm:text-4xl">
                {product.name}
              </h1>

              {product.sku && (
                <p className="mt-1.5 text-xs text-winnys-muted">
                  SKU: {product.sku} {product.unit ? `· ${product.unit}` : ''}
                </p>
              )}

              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-display text-3xl font-extrabold text-winnys-charcoal">
                  {formatNaira(product.price)}
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <span className="text-base text-winnys-muted line-through">
                    {formatNaira(product.compareAtPrice)}
                  </span>
                )}
              </div>

              <div className="mt-4">
                {inStock ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>In Stock ({product.stock} available)</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-winnys-red">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Currently Out of Stock</span>
                  </span>
                )}
              </div>

              <p className="mt-6 text-base leading-relaxed text-winnys-muted">
                {product.description}
              </p>

              {/* Quantity Selector & CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center rounded-full border border-winnys-border bg-white p-1">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-winnys-charcoal hover:bg-winnys-ivory"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[2.5rem] text-center text-sm font-bold text-winnys-charcoal">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(product.stock || 1, q + 1))}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-winnys-charcoal hover:bg-winnys-ivory"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <Button
                  size="lg"
                  disabled={!inStock}
                  onClick={handleAddToCart}
                  className="flex-1 sm:flex-none"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Cart — {formatNaira(product.price * quantity)}</span>
                </Button>
              </div>

              <div className="mt-6 border-t border-winnys-border pt-6">
                <WhatsAppActionLink
                  service="mart"
                  customMessage={`Hello Winnys Mart, I would like to enquire about "${product.name}" (${formatNaira(product.price)}).`}
                  label="Ask About This Product on WhatsApp"
                />
              </div>
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div className="mt-20 border-t border-winnys-border pt-14">
              <h2 className="font-display text-2xl font-bold text-winnys-charcoal">
                Related Products in {product.categoryName}
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((item) => (
                  <ProductCard key={item._id} product={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
