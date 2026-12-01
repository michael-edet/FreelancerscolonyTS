import { useState } from 'react';
import { Check, ShoppingBag, X } from 'lucide-react';
import { MediaFrame } from '../components/common/MediaFrame';
import { PageHeader } from '../components/common/PageHeader';
import { STORE_PRODUCTS } from '../data/store';
import { StoreProduct } from '../types';

interface StorePageProps {
  onNavigate: (path: string) => void;
  onAddToCart: (product: StoreProduct) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function StorePage({
  onNavigate,
  onAddToCart,
  cartCount,
  onOpenCart,
}: StorePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProduct, setActiveProduct] = useState<StoreProduct | null>(null);

  const categories = ['All', ...Array.from(new Set(STORE_PRODUCTS.map((p) => p.category)))];
  const visibleProducts =
    selectedCategory === 'All'
      ? STORE_PRODUCTS
      : STORE_PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <PageHeader
        sectionLabel="Store"
        title="Digital Product"
        accentWord="Store"
        description="Starter kits, engineering curricula, and modular UI/UX design bundles ready for immediate digital delivery."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.08] pb-6">
          <div className="inline-flex flex-wrap rounded-lg bg-[#F4F2EE] p-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === cat
                    ? 'bg-white text-[#141413] shadow-xs'
                    : 'text-[#57534E] hover:text-[#141413]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 rounded-lg bg-[#141413] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#EA580C]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="font-mono tabular-nums">Open Cart ({cartCount})</span>
          </button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-white"
            >
              <MediaFrame src={product.image} alt={product.title} />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs text-[#57534E]">
                      {product.category} &middot; {product.format}
                    </span>
                    <span className="font-mono text-lg font-semibold tabular-nums text-[#141413]">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-semibold text-[#141413]">
                    {product.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {product.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-black/[0.06] pt-4 text-xs text-[#44403C]">
                    {product.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EA580C]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="flex-1 rounded-lg bg-[#EA580C] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveProduct(product)}
                    className="rounded-lg border border-black/15 px-4 py-2.5 text-xs font-semibold text-[#141413] hover:border-[#141413]"
                  >
                    Inspect Pack
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeProduct.title}
        >
          <div className="w-full max-w-lg rounded-xl border border-black/10 bg-[#FAF9F7] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#57534E]">{activeProduct.format}</p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#141413]">
                  {activeProduct.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label="Close product modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#57534E] hover:bg-black/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              {activeProduct.description}
            </p>
            <ul className="mt-4 space-y-2 border-t border-black/[0.08] pt-4 text-sm text-[#141413]">
              {activeProduct.includes.map((inc) => (
                <li key={inc} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center justify-between border-t border-black/[0.08] pt-4">
              <span className="font-mono text-lg font-semibold tabular-nums text-[#141413]">
                ${activeProduct.price.toFixed(2)}
              </span>
              <button
                type="button"
                onClick={() => {
                  onAddToCart(activeProduct);
                  setActiveProduct(null);
                }}
                className="rounded-lg bg-[#EA580C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#C2410C]"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
