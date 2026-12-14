import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Heart, PackageSearch, User } from 'lucide-react';
import { ORDER_STAGES, SKIN_TYPES } from '../data/catalog';
import type { DemoOrder, SkinType } from '../types';
import { formatInr } from '../utils/format';

interface AccountPageProps {
  orders: DemoOrder[];
  wishlistCount: number;
  preferredSkinType: SkinType;
  onChangePreferredSkinType: (st: SkinType) => void;
  onOpenWishlist: () => void;
  onTrackOrder: (orderId: string, email: string) => void;
}

export function AccountPage({
  orders,
  wishlistCount,
  preferredSkinType,
  onChangePreferredSkinType,
  onOpenWishlist,
  onTrackOrder,
}: AccountPageProps) {
  const [guestName, setGuestName] = useState('Atelier Guest');
  const [guestEmail, setGuestEmail] = useState('guest@eloraskin.example');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSavePrefs = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pb-8 border-b border-[#E2D9CC] mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
              Member Space · Demo Session
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#221F1D]">
              My Account
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenWishlist}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F3EDE3] border border-[#E2D9CC] text-xs font-medium text-[#221F1D] hover:bg-[#EAE1D5] transition-colors cursor-pointer"
            >
              <Heart className="w-4 h-4 text-[#B6945A]" />
              <span>Saved Wishlist ({wishlistCount})</span>
            </button>

            <button
              type="button"
              onClick={() => onTrackOrder('ELR-8421', 'ananya@example.com')}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#221F1D] text-[#FAF7F2] text-xs font-medium hover:bg-[#3A3532] transition-colors cursor-pointer"
            >
              <PackageSearch className="w-4 h-4" />
              <span>Open Order Tracker</span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Profile Preferences */}
          <div className="lg:col-span-4">
            <form
              onSubmit={handleSavePrefs}
              className="p-6 bg-[#F3EDE3] border border-[#E2D9CC] space-y-4"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-[#DFD3C3]">
                <div className="w-10 h-10 bg-[#FAF7F2] border border-[#DFD3C3] flex items-center justify-center">
                  <User className="w-5 h-5 text-[#221F1D]" strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-[#221F1D]">
                    Profile Preferences
                  </h2>
                  <p className="text-xs text-[#5C554E]">
                    Stored locally for this demo session
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#DFD3C3] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#DFD3C3] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1">
                  Browsing Skin Type
                </label>
                <select
                  value={preferredSkinType}
                  onChange={(e) =>
                    onChangePreferredSkinType(e.target.value as SkinType)
                  }
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#DFD3C3] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
                >
                  {SKIN_TYPES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#221F1D] text-[#FAF7F2] text-xs font-medium tracking-wide hover:bg-[#3A3532] transition-colors cursor-pointer"
              >
                Save Preferences
              </button>

              {savedNotice && (
                <p className="text-xs text-[#495746] inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Preferences updated for your session.</span>
                </p>
              )}
            </form>
          </div>

          {/* Order History */}
          <div className="lg:col-span-8">
            <div className="mb-5">
              <h2 className="font-serif text-3xl text-[#221F1D] mb-1">
                Order History (Demo &amp; Sample Orders)
              </h2>
              <p className="text-sm text-[#5C554E]">
                Click any order below to inspect its 6-stage demonstration
                tracking timeline.
              </p>
            </div>

            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.orderId}
                  className="p-5 sm:p-6 bg-[#FAF7F2] border border-[#E2D9CC] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C554E]">
                      <span className="font-medium text-[#221F1D] tabular-nums">
                        {order.orderId}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{order.orderDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{order.city}</span>
                      {order.isUserCreated && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#5E6D5B] font-medium">
                            Placed This Session
                          </span>
                        </>
                      )}
                    </div>
                    <p className="font-serif text-xl text-[#221F1D]">
                      {order.items.map((i) => i.name).join(', ')}
                    </p>
                    <p className="text-xs text-[#5C554E]">
                      Status:{' '}
                      <strong className="text-[#221F1D]">
                        {ORDER_STAGES[order.currentStageIndex]}
                      </strong>{' '}
                      · Est. Delivery {order.estimatedDelivery}
                    </p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                    <span className="text-base font-medium text-[#221F1D] tabular-nums">
                      {formatInr(order.totalInr)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onTrackOrder(order.orderId, order.email)}
                      className="px-4 py-2 bg-[#F3EDE3] border border-[#D4C9B9] text-xs font-medium text-[#221F1D] hover:bg-[#EAE1D5] transition-colors cursor-pointer"
                    >
                      Track Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
