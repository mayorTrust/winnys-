import React from 'react';
import { Info } from 'lucide-react';

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center';
  return (
    <div className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-winnys-red">
          <span className="h-1.5 w-1.5 rounded-full bg-winnys-yellow" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-winnys-charcoal sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-winnys-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export function SampleCatalogueBanner({ division = 'products', className = '' }) {
  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border border-winnys-border bg-winnys-ivory/80 px-4 py-3 text-xs sm:text-sm text-winnys-charcoal ${className}`}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-winnys-red" />
      <p className="leading-relaxed text-winnys-muted">
        <strong className="font-semibold text-winnys-charcoal">Editable Sample Catalogue:</strong>{' '}
        The {division} and NGN prices shown below are provisional placeholders for demonstration.
        Management can replace inventory, photos, and official pricing directly via the secure Admin
        Dashboard before launch.
      </p>
    </div>
  );
}
