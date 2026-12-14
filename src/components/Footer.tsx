import type { PageRoute } from '../types';
import { BrandLogo } from './BrandMark';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#221F1D] text-[#EAE1D5] border-t border-[#3A342F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#3A342F]">
          <div className="md:col-span-5">
            <div className="mb-4">
              <BrandLogo variant="light" showTagline size="md" />
            </div>
            <p className="text-sm text-[#BFB5A8] leading-relaxed max-w-sm">
              Thoughtful botanical formulations crafted for daily stillness,
              barrier comfort, and quiet luminosity.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs tracking-[0.14em] uppercase text-[#B6945A] font-sans font-medium mb-4">
              Shop &amp; Rituals
            </h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'shop', label: 'Shop All' },
                  { id: 'collections', label: 'Collections' },
                  { id: 'skin-type', label: 'Skin Type' },
                ] as Array<{ id: PageRoute; label: string }>
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-[#DED5C8] hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs tracking-[0.14em] uppercase text-[#B6945A] font-sans font-medium mb-4">
              House &amp; Care
            </h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { id: 'about', label: 'About' },
                  { id: 'journal', label: 'Journal' },
                  { id: 'track-order', label: 'Track Order' },
                  { id: 'account', label: 'My Account' },
                  { id: 'contact', label: 'Contact' },
                ] as Array<{ id: PageRoute; label: string }>
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-[#DED5C8] hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs tracking-[0.14em] uppercase text-[#B6945A] font-sans font-medium mb-4">
              Atelier Correspondence
            </h3>
            <p className="text-sm text-[#DED5C8] mb-1.5">
              concierge@eloraskin.example
            </p>
            <p className="text-sm text-[#BFB5A8] leading-relaxed">
              Kala Ghoda Studio, Mumbai
              <br />
              Tuesday – Sunday, 10:30 – 19:30 IST
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A79E92]">
          <p>© {new Date().getFullYear()} ÉLORA SKIN. Concept Portfolio Storefront.</p>
          <p>
            Illustrative demo storefront · Sample ratings, demo tracking, and
            simulated checkout only.
          </p>
        </div>
      </div>
    </footer>
  );
}
