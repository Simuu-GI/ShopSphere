import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FiInstagram, FiTwitter, FiFacebook, FiGithub, 
  FiArrowRight, FiShield, FiTruck, FiRefreshCw 
} from 'react-icons/fi';
import { categories } from '../data/products';

const Footer = () => {
  return (
    <footer className="border-t border-[#E5E5E5] bg-[#FFFFFF] text-[#0B0B0C] pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Guarantee Trio */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 rounded-xl border border-[#E5E5E5] bg-[#F4F4F4] p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-[#0B0B0C] shadow-xs">
              <FiTruck className="h-5 w-5" />
            </div>
            <div>
              <h5 className="font-bold text-xs uppercase tracking-wider text-[#0B0B0C]">Express Dispatch</h5>
              <p className="text-xs text-[#737373]">Insured 48-hour delivery on all orders</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-[#0B0B0C] shadow-xs">
              <FiShield className="h-5 w-5" />
            </div>
            <div>
              <h5 className="font-bold text-xs uppercase tracking-wider text-[#0B0B0C]">Encrypted Checkout</h5>
              <p className="text-xs text-[#737373]">Bank-grade 256-bit SSL transaction security</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-[#0B0B0C] shadow-xs">
              <FiRefreshCw className="h-5 w-5" />
            </div>
            <div>
              <h5 className="font-bold text-xs uppercase tracking-wider text-[#0B0B0C]">30-Day Easy Returns</h5>
              <p className="text-xs text-[#737373]">Complimentary collection & instant reimbursement</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 pt-4">
          {/* Brand Col */}
          <div className="space-y-4 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B0B0C] text-white">
                ✦
              </div>
              <span className="text-xl font-black text-[#0B0B0C] tracking-tight">ShopSphere</span>
            </Link>

            <p className="text-xs text-[#737373] max-w-sm leading-relaxed">
              ShopSphere is an international multi-category platform inspired by editorial restraint and modern design. Everyday luxury across 9 essential departments.
            </p>

            {/* Social Media Icons */}
            <div className="flex gap-2 pt-2">
              {[
                { icon: FiInstagram, label: 'Instagram', href: 'https://instagram.com' },
                { icon: FiTwitter, label: 'Twitter / X', href: 'https://twitter.com' },
                { icon: FiFacebook, label: 'Facebook', href: 'https://facebook.com' },
                { icon: FiGithub, label: 'GitHub', href: 'https://github.com' },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E5] text-[#242424] transition-colors hover:bg-[#0B0B0C] hover:text-white hover:border-[#0B0B0C]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Categories Links */}
          <div>
            <h5 className="text-xs font-mono font-bold uppercase tracking-widest text-[#A3A3A3] mb-4">
              Categories
            </h5>
            <ul className="space-y-2.5 text-xs font-medium text-[#242424]">
              {categories.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link to={`/shop?category=${c.slug}`} className="hover:text-[#0B0B0C] hover:underline">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support & FAQs */}
          <div>
            <h5 className="text-xs font-mono font-bold uppercase tracking-widest text-[#A3A3A3] mb-4">
              Customer Support
            </h5>
            <ul className="space-y-2.5 text-xs font-medium text-[#242424]">
              <li><Link to="/orders" className="hover:text-[#0B0B0C] hover:underline">Track Order</Link></li>
              <li><Link to="/checkout" className="hover:text-[#0B0B0C] hover:underline">Shipping Information</Link></li>
              <li><a href="#returns" className="hover:text-[#0B0B0C] hover:underline">Return Policy</a></li>
              <li><a href="#faq" className="hover:text-[#0B0B0C] hover:underline">FAQs & Help Center</a></li>
              <li><Link to="/about" className="hover:text-[#0B0B0C] hover:underline">About ShopSphere</Link></li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div>
            <h5 className="text-xs font-mono font-bold uppercase tracking-widest text-[#A3A3A3] mb-4">
              Legal & Privacy
            </h5>
            <ul className="space-y-2.5 text-xs font-medium text-[#242424]">
              <li><a href="#privacy" className="hover:text-[#0B0B0C] hover:underline">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-[#0B0B0C] hover:underline">Terms & Conditions</a></li>
              <li><a href="#cookies" className="hover:text-[#0B0B0C] hover:underline">Cookie Settings</a></li>
              <li><a href="#security" className="hover:text-[#0B0B0C] hover:underline">Security Architecture</a></li>
              <li><a href="#sitemap" className="hover:text-[#0B0B0C] hover:underline">Directory Sitemap</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="border-t border-[#E5E5E5] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#737373]">
          <p>© {new Date().getFullYear()} ShopSphere Inc. All rights reserved. Monochromatic Luxury Edit.</p>
          <div className="flex items-center gap-6 text-[11px] font-mono">
            <span>CURATED IN COPENHAGEN</span>
            <span>SHIPPED WORLDWIDE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
