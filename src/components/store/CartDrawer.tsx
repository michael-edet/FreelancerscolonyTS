import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem } from '../../types';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerEmail, setCustomerEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [submittedOrderEmail, setSubmittedOrderEmail] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customerEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Enter a valid email address to receive your digital download links.');
      return;
    }
    setEmailError('');
    setSubmittedOrderEmail(trimmed);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Digital Product Cart"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#FAF9F7] shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/[0.08] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#EA580C]" />
            <h2 className="font-display text-lg font-semibold text-[#141413]">Your Order</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmittedOrderEmail(null);
              onClose();
            }}
            aria-label="Close cart"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#57534E] transition-colors hover:bg-black/5 hover:text-[#141413]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {submittedOrderEmail ? (
            <div className="rounded-xl border border-black/[0.08] bg-white p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
              <h3 className="mt-4 font-display text-xl font-semibold text-[#141413]">
                Order Request Confirmed
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                Download links and invoice details have been queued for{' '}
                <span className="font-medium text-[#141413]">{submittedOrderEmail}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedOrderEmail(null);
                  setCustomerEmail('');
                  onClose();
                }}
                className="mt-6 w-full rounded-lg bg-[#141413] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#EA580C]"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm font-medium text-[#141413]">Your cart is empty</p>
              <p className="mt-2 text-sm text-[#57534E]">
                Add any digital kit, course bundle, or UI system from the Store to reserve your
                downloads.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-black/[0.08]">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="py-4 first:pt-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-semibold text-[#141413]">{product.title}</h3>
                      <p className="mt-1 text-xs text-[#57534E]">{product.format}</p>
                    </div>
                    <p className="font-mono text-sm font-medium tabular-nums text-[#141413]">
                      ${(product.price * quantity).toFixed(2)}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-lg border border-black/10 bg-white">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, -1)}
                        aria-label={`Decrease quantity of ${product.title}`}
                        className="inline-flex h-9 w-9 items-center justify-center text-[#57534E] hover:text-[#141413]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center font-mono text-xs tabular-nums text-[#141413]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, 1)}
                        aria-label={`Increase quantity of ${product.title}`}
                        className="inline-flex h-9 w-9 items-center justify-center text-[#57534E] hover:text-[#141413]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] transition-colors hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !submittedOrderEmail && (
          <form
            onSubmit={handleCheckout}
            className="border-t border-black/[0.08] bg-white px-6 py-5"
          >
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#57534E]">Total</span>
              <span className="font-mono text-lg font-semibold tabular-nums text-[#141413]">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <div className="mt-4">
              <label htmlFor="cart-email" className="block text-xs font-medium text-[#141413]">
                Delivery Email
              </label>
              <input
                id="cart-email"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-black/15 bg-[#FAF9F7] px-3 py-2.5 text-sm text-[#141413] placeholder:text-[#78716C] focus:border-[#EA580C] focus:outline-none"
                required
              />
              {emailError && <p className="mt-1.5 text-xs text-red-700">{emailError}</p>}
            </div>

            <button
              type="submit"
              className="mt-4 w-full rounded-lg bg-[#EA580C] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#C2410C]"
            >
              Complete Digital Order
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
