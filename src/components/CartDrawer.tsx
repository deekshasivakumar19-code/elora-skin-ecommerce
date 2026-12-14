import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  PackageSearch,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { CartItem, DemoOrder, OrderItemSummary } from '../types';
import { formatInr } from '../utils/format';
import { BrandMonogram } from './BrandMark';
import { ProductArtwork } from './ProductArtwork';

interface CartDrawerProps {
  isOpen: boolean;
  initialStep?: 'bag' | 'checkout';
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onCreateDemoOrder: (order: DemoOrder) => void;
  onTrackCreatedOrder: (orderId: string, email: string) => void;
  onBrowseShop: () => void;
}

const FREE_SHIPPING_THRESHOLD = 3000;

export function CartDrawer({
  isOpen,
  initialStep = 'bag',
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCreateDemoOrder,
  onTrackCreatedOrder,
  onBrowseShop,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>(initialStep);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (step !== 'confirmed') {
        setStep(initialStep);
      }
    } else if (step === 'confirmed') {
      setStep('bag');
    }
  }, [isOpen, initialStep]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const enrichedItems = items
    .map((ci) => ({
      ...ci,
      product: PRODUCTS.find((p) => p.id === ci.productId),
    }))
    .filter((entry) => Boolean(entry.product));

  const subtotal = enrichedItems.reduce(
    (sum, entry) => sum + (entry.product?.priceInr ?? 0) * entry.quantity,
    0
  );

  const shippingCost =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 180;
  const orderTotal = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const progressPct = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      phone.trim().length < 8 ||
      !address.trim() ||
      !city.trim() ||
      pinCode.trim().length < 5
    ) {
      setFormError(
        'Please complete all shipping fields with a valid email, phone, and PIN code.'
      );
      return;
    }

    setFormError('');
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newOrderId = `ELR-${randomCode}`;

    const orderItems: OrderItemSummary[] = enrichedItems
      .filter((entry) => entry.product)
      .map((entry) => ({
        productId: entry.product!.id,
        name: entry.product!.name,
        volume: entry.product!.volume,
        quantity: entry.quantity,
        priceInr: entry.product!.priceInr,
      }));

    const today = new Date();
    const est = new Date(today.getTime() + 4 * 24 * 60 * 60 * 1000);
    const fmt = (d: Date) =>
      d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });

    const newOrder: DemoOrder = {
      orderId: newOrderId,
      email: email.trim(),
      customerName: fullName.trim(),
      city: city.trim(),
      orderDate: fmt(today),
      estimatedDelivery: fmt(est),
      currentStageIndex: 1, // Confirmed in demo simulation
      totalInr: orderTotal,
      items: orderItems,
      isUserCreated: true,
    };

    onCreateDemoOrder(newOrder);
    setConfirmedOrder(newOrder);
    onClearCart();
    setStep('confirmed');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1D1916]/50 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full border-l border-[#E2D9CC] flex flex-col shadow-2xl"
          >
            {/* Header with É Monogram */}
            <div className="px-6 py-4 border-b border-[#E2D9CC] flex items-center justify-between">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('bag')}
                    aria-label="Return to bag"
                    className="w-8 h-8 flex items-center justify-center text-[#221F1D] hover:bg-[#EAE1D5] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <BrandMonogram variant="dark" className="w-7 h-7" />
                <h2 className="font-serif text-2xl font-normal text-[#221F1D]">
                  {step === 'bag' && 'Your Ritual Bag'}
                  {step === 'checkout' && 'Demo Checkout'}
                  {step === 'confirmed' && 'Order Confirmed'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="w-9 h-9 flex items-center justify-center text-[#221F1D] hover:bg-[#EAE1D5] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Step 1: Bag View */}
            {step === 'bag' && (
              <>
                {enrichedItems.length > 0 && (
                  <div className="px-6 py-3.5 bg-[#F3EDE3] border-b border-[#E2D9CC]">
                    <p className="text-xs text-[#3F3A35] mb-2">
                      {remainingForFreeShipping > 0
                        ? `Add ${formatInr(remainingForFreeShipping)} more for complimentary delivery.`
                        : 'Complimentary standard delivery unlocked.'}
                    </p>
                    <div className="w-full h-1 bg-[#DFD3C3] overflow-hidden">
                      <div
                        className="h-full bg-[#5E6D5B] transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="flex-1 overflow-y-auto px-6 py-6">
                  {enrichedItems.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                      <ShoppingBag
                        className="w-10 h-10 text-[#B6945A] mb-4"
                        strokeWidth={1.2}
                      />
                      <p className="font-serif text-2xl text-[#221F1D] mb-2">
                        Your bag is currently empty.
                      </p>
                      <p className="text-sm text-[#5C554E] mb-6 max-w-xs">
                        Explore our 31 botanical serums, cleansers, masks, and
                        mineral sun care to begin your daily ritual.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onBrowseShop();
                        }}
                        className="px-6 py-3 bg-[#221F1D] text-[#FAF7F2] text-xs font-medium tracking-wide hover:bg-[#3A3532] transition-colors cursor-pointer"
                      >
                        Explore Formulations
                      </button>
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#E2D9CC]">
                      {enrichedItems.map(({ product, quantity }) => {
                        if (!product) return null;
                        return (
                          <li key={product.id} className="py-5 first:pt-0">
                            <div className="flex gap-4">
                              <div className="w-20 h-20 shrink-0 border border-[#E2D9CC] bg-[#EFE9E0]">
                                <ProductArtwork
                                  imageUrl={product.imageUrl}
                                  imageCrop={product.imageCrop}
                                  name={product.name}
                                  className="w-full h-full"
                                />
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <p className="text-[11px] uppercase tracking-wider text-[#5C554E]">
                                      {product.category} · {product.volume}
                                    </p>
                                    <h3 className="font-serif text-lg text-[#221F1D] leading-snug">
                                      {product.name}
                                    </h3>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => onRemoveItem(product.id)}
                                    aria-label={`Remove ${product.name}`}
                                    className="text-[#7A7268] hover:text-[#221F1D] p-1 cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                                  </button>
                                </div>

                                <div className="mt-3 flex items-center justify-between">
                                  <div className="flex items-center border border-[#D4C9B9] bg-[#F3EDE3] h-8">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onUpdateQuantity(product.id, -1)
                                      }
                                      aria-label={`Decrease quantity of ${product.name}`}
                                      className="w-8 h-full flex items-center justify-center text-[#221F1D] hover:bg-[#EAE1D5] cursor-pointer"
                                    >
                                      <Minus className="w-3 h-3" />
                                    </button>
                                    <span className="w-8 text-center text-xs font-medium tabular-nums">
                                      {quantity}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onUpdateQuantity(product.id, 1)
                                      }
                                      aria-label={`Increase quantity of ${product.name}`}
                                      className="w-8 h-full flex items-center justify-center text-[#221F1D] hover:bg-[#EAE1D5] cursor-pointer"
                                    >
                                      <Plus className="w-3 h-3" />
                                    </button>
                                  </div>

                                  <span className="text-sm font-medium text-[#221F1D] tabular-nums">
                                    {formatInr(product.priceInr * quantity)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {enrichedItems.length > 0 && (
                  <div className="p-6 border-t border-[#E2D9CC] bg-[#F3EDE3] space-y-4">
                    <div className="space-y-1.5 text-sm">
                      <div className="flex justify-between text-[#5C554E]">
                        <span>Subtotal</span>
                        <span className="tabular-nums">
                          {formatInr(subtotal)}
                        </span>
                      </div>
                      <div className="flex justify-between text-[#5C554E]">
                        <span>Delivery (Demo)</span>
                        <span className="tabular-nums">
                          {shippingCost === 0
                            ? 'Complimentary'
                            : formatInr(shippingCost)}
                        </span>
                      </div>
                      <div className="flex justify-between text-base font-medium text-[#221F1D] pt-2 border-t border-[#E2D9CC]">
                        <span>Total</span>
                        <span className="tabular-nums">
                          {formatInr(orderTotal)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep('checkout')}
                      className="w-full py-3.5 bg-[#221F1D] text-[#FAF7F2] text-sm font-medium tracking-wide hover:bg-[#3A3532] transition-colors cursor-pointer"
                    >
                      Proceed to Demo Checkout
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Step 2: Demo Checkout Form (No Real Payment Details Collected) */}
            {step === 'checkout' && (
              <form
                onSubmit={handleCheckoutSubmit}
                className="flex-1 overflow-y-auto p-6 space-y-5"
                noValidate
              >
                <div className="p-3.5 bg-[#EAE1D5]/75 border border-[#D4C9B9] text-xs text-[#3F3A35] leading-relaxed">
                  <strong>Demo Checkout:</strong> Generates a trackable sample
                  order ID locally. No payment card information is collected and
                  no real charge occurs.
                </div>

                {/* Order Summary Preview */}
                <div className="p-4 bg-[#F3EDE3] border border-[#E2D9CC] space-y-2">
                  <p className="text-[11px] uppercase tracking-wider text-[#5C554E]">
                    Order Summary ({enrichedItems.length}{' '}
                    {enrichedItems.length === 1 ? 'item' : 'items'})
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#221F1D]">
                    {enrichedItems.map(({ product, quantity }) =>
                      product ? (
                        <li
                          key={product.id}
                          className="flex justify-between gap-2"
                        >
                          <span className="truncate">
                            {product.name} × {quantity}
                          </span>
                          <span className="tabular-nums shrink-0">
                            {formatInr(product.priceInr * quantity)}
                          </span>
                        </li>
                      ) : null
                    )}
                  </ul>
                  <div className="pt-2 border-t border-[#DFD3C3] flex justify-between text-sm font-medium text-[#221F1D]">
                    <span>Demo Total</span>
                    <span className="tabular-nums">
                      {formatInr(orderTotal)}
                    </span>
                  </div>
                </div>

                {/* Customer & Delivery Fields */}
                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1">
                      Customer Full Name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Aarohi Sharma"
                      className="w-full px-3.5 py-2.5 bg-[#F3EDE3] border border-[#E2D9CC] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1">
                        Email (for tracking)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 bg-[#F3EDE3] border border-[#E2D9CC] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3.5 py-2.5 bg-[#F3EDE3] border border-[#E2D9CC] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1">
                      Delivery Address
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street, apartment, or studio"
                      className="w-full px-3.5 py-2.5 bg-[#F3EDE3] border border-[#E2D9CC] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Mumbai"
                        className="w-full px-3.5 py-2.5 bg-[#F3EDE3] border border-[#E2D9CC] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1">
                        PIN Code
                      </label>
                      <input
                        type="text"
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        placeholder="400001"
                        className="w-full px-3.5 py-2.5 bg-[#F3EDE3] border border-[#E2D9CC] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
                      />
                    </div>
                  </div>
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-[#9E3F33]">
                    {formError}
                  </p>
                )}

                <div className="pt-3 border-t border-[#E2D9CC]">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#5E6D5B] text-white text-sm font-medium tracking-wide hover:bg-[#495746] transition-colors cursor-pointer"
                  >
                    Confirm Demo Order
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Confirmation Receipt */}
            {step === 'confirmed' && confirmedOrder && (
              <div className="flex-1 p-8 flex flex-col items-center justify-center text-center">
                <CheckCircle2
                  className="w-12 h-12 text-[#5E6D5B] mb-4"
                  strokeWidth={1.4}
                />
                <p className="text-xs uppercase tracking-[0.16em] text-[#5C554E] mb-2">
                  Demo Order Confirmed
                </p>
                <h3 className="font-serif text-3xl text-[#221F1D] mb-3">
                  Thank you, {confirmedOrder.customerName}.
                </h3>
                <p className="text-sm text-[#5C554E] leading-relaxed mb-6 max-w-xs">
                  Your simulated order{' '}
                  <strong className="text-[#221F1D]">
                    {confirmedOrder.orderId}
                  </strong>{' '}
                  has been saved for{' '}
                  <strong className="text-[#221F1D] tabular-nums">
                    {formatInr(confirmedOrder.totalInr)}
                  </strong>
                  . No real transaction occurred.
                </p>

                <div className="flex flex-col w-full gap-2.5 max-w-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setStep('bag');
                      onClose();
                      onTrackCreatedOrder(
                        confirmedOrder.orderId,
                        confirmedOrder.email
                      );
                    }}
                    className="w-full py-3 bg-[#5E6D5B] text-white text-xs font-medium tracking-wide hover:bg-[#495746] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <PackageSearch className="w-4 h-4" />
                    <span>Track Demo Order ({confirmedOrder.orderId})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setStep('bag');
                      onClose();
                    }}
                    className="w-full py-3 border border-[#221F1D] text-[#221F1D] text-xs font-medium tracking-wide hover:bg-[#F3EDE3] transition-colors cursor-pointer"
                  >
                    Return to Storefront
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
