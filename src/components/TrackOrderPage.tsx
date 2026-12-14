import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, PackageSearch } from 'lucide-react';
import { ORDER_STAGES } from '../data/catalog';
import type { DemoOrder } from '../types';
import { formatInr } from '../utils/format';

interface TrackOrderPageProps {
  orders: DemoOrder[];
  initialOrderId?: string;
  initialEmail?: string;
  onAdvanceDemoStage?: (orderId: string) => void;
}

export function TrackOrderPage({
  orders,
  initialOrderId = '',
  initialEmail = '',
  onAdvanceDemoStage,
}: TrackOrderPageProps) {
  const [orderIdInput, setOrderIdInput] = useState(initialOrderId);
  const [emailInput, setEmailInput] = useState(initialEmail);
  const [matchedOrder, setMatchedOrder] = useState<DemoOrder | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialOrderId) {
      setOrderIdInput(initialOrderId);
      setEmailInput(initialEmail);
      const found = orders.find(
        (o) =>
          o.orderId.toUpperCase() === initialOrderId.trim().toUpperCase() &&
          (!initialEmail ||
            o.email.toLowerCase() === initialEmail.trim().toLowerCase())
      );
      if (found) {
        setMatchedOrder(found);
        setErrorMsg('');
      }
    }
  }, [initialOrderId, initialEmail, orders]);

  // Keep matchedOrder in sync if demo stage advances
  useEffect(() => {
    if (!matchedOrder) return;
    const updated = orders.find((o) => o.orderId === matchedOrder.orderId);
    if (updated) setMatchedOrder(updated);
  }, [orders, matchedOrder]);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const idClean = orderIdInput.trim().toUpperCase();
    const emailClean = emailInput.trim().toLowerCase();

    if (!idClean || !emailClean) {
      setErrorMsg('Please enter both an Order ID and the verification email.');
      setMatchedOrder(null);
      return;
    }

    const found = orders.find(
      (o) =>
        o.orderId.toUpperCase() === idClean &&
        o.email.toLowerCase() === emailClean
    );

    if (!found) {
      setErrorMsg(
        'No matching demo order was found. Try one of the sample orders listed below or place a new demo order at checkout.'
      );
      setMatchedOrder(null);
      return;
    }

    setErrorMsg('');
    setMatchedOrder(found);
  };

  const handleQuickFill = (sample: DemoOrder) => {
    setOrderIdInput(sample.orderId);
    setEmailInput(sample.email);
    setErrorMsg('');
    setMatchedOrder(sample);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF7F2]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pb-8 border-b border-[#E2D9CC] mb-8"
        >
          <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
            Demonstration System
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#221F1D] mb-3">
            Track Your Order
          </h1>
          <p className="text-sm sm:text-base text-[#5C554E] max-w-2xl leading-relaxed">
            Interactive demonstration order tracker using pre-populated sample
            records and demo orders placed during your session. No live courier
            integration is connected.
          </p>
        </motion.div>

        {/* Lookup Form */}
        <form
          onSubmit={handleTrack}
          noValidate
          className="p-6 sm:p-8 bg-[#F3EDE3] border border-[#E2D9CC] mb-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
            <div className="sm:col-span-4">
              <label
                htmlFor="track-order-id"
                className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1.5"
              >
                Order ID
              </label>
              <input
                id="track-order-id"
                type="text"
                value={orderIdInput}
                onChange={(e) => setOrderIdInput(e.target.value)}
                placeholder="e.g. ELR-8421"
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#DFD3C3] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
              />
            </div>

            <div className="sm:col-span-5">
              <label
                htmlFor="track-order-email"
                className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1.5"
              >
                Verification Email (Demo)
              </label>
              <input
                id="track-order-email"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="e.g. ananya@example.com"
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#DFD3C3] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
              />
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full py-3 px-5 bg-[#221F1D] text-[#FAF7F2] text-sm font-medium tracking-wide hover:bg-[#3A3532] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <PackageSearch className="w-4 h-4" />
                <span>Track Order</span>
              </button>
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="mt-4 text-xs text-[#9E3F33]">
              {errorMsg}
            </p>
          )}

          {/* Quick Sample Lookup Buttons */}
          <div className="mt-5 pt-4 border-t border-[#E2D9CC] flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-wider text-[#5C554E] mr-1">
              Sample Orders to Test:
            </span>
            {orders.slice(0, 5).map((sample) => (
              <button
                key={sample.orderId}
                type="button"
                onClick={() => handleQuickFill(sample)}
                className="px-3 py-1.5 bg-[#FAF7F2] border border-[#DFD3C3] text-xs text-[#221F1D] hover:bg-[#EAE1D5] transition-colors tabular-nums cursor-pointer"
              >
                {sample.orderId} · {ORDER_STAGES[sample.currentStageIndex]}
              </button>
            ))}
          </div>
        </form>

        {/* Matched Order Timeline & Summary */}
        {matchedOrder && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#FAF7F2] border border-[#E2D9CC] p-6 sm:p-10 space-y-8"
          >
            {/* Order Summary Header */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pb-6 border-b border-[#E2D9CC]">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#5C554E] mb-1">
                  Order Number
                </p>
                <p className="font-serif text-2xl text-[#221F1D] tabular-nums">
                  {matchedOrder.orderId}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#5C554E] mb-1">
                  Order Date
                </p>
                <p className="text-sm font-medium text-[#221F1D]">
                  {matchedOrder.orderDate}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#5C554E] mb-1">
                  Estimated Delivery
                </p>
                <p className="text-sm font-medium text-[#221F1D]">
                  {matchedOrder.estimatedDelivery}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#5C554E] mb-1">
                  Total Amount
                </p>
                <p className="text-sm font-medium text-[#221F1D] tabular-nums">
                  {formatInr(matchedOrder.totalInr)}
                </p>
              </div>
            </div>

            {/* Current Status Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-[#F3EDE3] border border-[#E2D9CC]">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#5C554E]">
                  Current Demo Status · Destination: {matchedOrder.city}
                </p>
                <p className="font-serif text-2xl text-[#221F1D]">
                  {ORDER_STAGES[matchedOrder.currentStageIndex]}
                </p>
              </div>

              {onAdvanceDemoStage &&
                matchedOrder.currentStageIndex < ORDER_STAGES.length - 1 && (
                  <button
                    type="button"
                    onClick={() => onAdvanceDemoStage(matchedOrder.orderId)}
                    className="px-4 py-2 border border-[#221F1D] text-xs font-medium text-[#221F1D] hover:bg-[#221F1D] hover:text-[#FAF7F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Simulate Next Stage
                  </button>
                )}
            </div>

            {/* 6-Stage Visual Timeline */}
            <div>
              <p className="text-xs uppercase tracking-wider text-[#5C554E] mb-5">
                Fulfilment Timeline ({matchedOrder.currentStageIndex + 1} of{' '}
                {ORDER_STAGES.length})
              </p>

              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
                {ORDER_STAGES.map((stage, idx) => {
                  const isCompleted = idx <= matchedOrder.currentStageIndex;
                  const isCurrent = idx === matchedOrder.currentStageIndex;
                  return (
                    <li
                      key={stage}
                      className={`p-4 border transition-colors ${
                        isCurrent
                          ? 'bg-[#221F1D] text-[#FAF7F2] border-[#221F1D]'
                          : isCompleted
                            ? 'bg-[#F3EDE3] text-[#221F1D] border-[#5E6D5B]'
                            : 'bg-[#FAF7F2] text-[#7A7268] border-[#E2D9CC]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-medium tabular-nums">
                          0{idx + 1}
                        </span>
                        {isCompleted && (
                          <Check
                            className={`w-4 h-4 ${
                              isCurrent ? 'text-[#B6945A]' : 'text-[#5E6D5B]'
                            }`}
                            strokeWidth={2}
                          />
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-medium leading-snug">
                        {stage}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Products Ordered */}
            <div className="pt-6 border-t border-[#E2D9CC]">
              <p className="text-xs uppercase tracking-wider text-[#5C554E] mb-4">
                Products in This Order
              </p>
              <ul className="divide-y divide-[#E2D9CC] border-y border-[#E2D9CC]">
                {matchedOrder.items.map((item) => (
                  <li
                    key={`${matchedOrder.orderId}-${item.productId}`}
                    className="py-3.5 flex items-center justify-between gap-4 text-sm"
                  >
                    <div>
                      <p className="font-serif text-lg text-[#221F1D]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#5C554E]">
                        {item.volume} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="font-medium text-[#221F1D] tabular-nums">
                      {formatInr(item.priceInr * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
