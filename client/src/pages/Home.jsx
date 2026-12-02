import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productSlice';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist } from '../store/wishlistSlice';
import { 
  FiArrowRight, FiShield, FiTruck, FiRefreshCw, FiCompass, 
  FiLayers, FiHeart, FiEye, FiCheck, FiMail, FiStar 
} from 'react-icons/fi';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';
import { categories } from '../data/products';

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { products, loading } = useSelector((state) => state.products);
  const { wishlist } = useSelector((state) => state.wishlist);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [activeCollectionTab, setActiveCollectionTab] = useState('trending');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts({ limit: 16 }));
  }, [dispatch]);

  const handleAddToCart = (product) => {
    const productId = product._id || product.id;
    dispatch(addToCart({ productId, quantity: 1 })).then(() => {
      toast.success(`${product.name} added to cart`);
    });
  };

  const handleWishlistToggle = (product) => {
    const productId = product._id || product.id;
    dispatch(toggleWishlist(productId)).then(() => {
      const isFav = wishlist.some((id) => id === productId || id?._id === productId);
      toast.success(isFav ? 'Removed from wishlist' : 'Saved to wishlist');
    });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    setSubscribed(true);
    toast.success('Thank you for subscribing to ShopSphere Edit');
    setNewsletterEmail('');
  };

  // Trending products slice (first 8)
  const trendingProducts = products.filter((p) => p.isTrending || true).slice(0, 8);

  // Filter products by collection tabs
  const collectionProducts = products.filter((p) => {
    if (activeCollectionTab === 'trending') return p.isTrending;
    if (activeCollectionTab === 'bestSellers') return p.isBestSeller;
    if (activeCollectionTab === 'newArrivals') return p.isNewArrival;
    if (activeCollectionTab === 'exclusive') return p.isExclusive;
    return true;
  });

  return (
    <div className="bg-white text-[#0B0B0C] min-h-screen">
      {/* 4.A HERO SECTION (Midnight Black with Iconic White Light Beam) */}
      <HeroSection />

      {/* 4.B SHOP BY CATEGORIES (Asymmetrical Editorial Grid for 9 Categories) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E5E5] pb-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#A3A3A3]">
              01 / DEPARTMENTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B0B0C] tracking-tight mt-1">
              Shop by Categories
            </h2>
            <p className="text-sm text-[#737373] mt-1 max-w-lg">
              Nine distinctive realms of elevated living, each curated with minimalist discipline.
            </p>
          </div>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#0B0B0C] hover:text-[#737373] transition-colors"
          >
            <span>Explore All 9 Categories</span>
            <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[280px]">
          {categories.map((cat, idx) => {
            // Editorial asymmetry configurations:
            // 0 (Grocery): col-span-2 row-span-2 (feature banner)
            // 1 (Shoes): col-span-1 row-span-2 (tall vertical)
            // 6 (Furniture): col-span-2 row-span-1 (wide landscape)
            let cardSpan = 'col-span-1 row-span-1';
            if (cat.id === 'grocery') cardSpan = 'md:col-span-2 md:row-span-2';
            else if (cat.id === 'shoes') cardSpan = 'md:col-span-1 md:row-span-2';
            else if (cat.id === 'furniture') cardSpan = 'md:col-span-2 md:row-span-1';

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => navigate(`/shop?category=${cat.slug}`)}
                className={`group relative overflow-hidden rounded-lg bg-[#171717] cursor-pointer shadow-xs border border-[#E5E5E5] transition-all duration-500 hover:shadow-xl ${cardSpan}`}
              >
                {/* Background Image with Zoom */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  loading="lazy"
                />

                {/* Monochromatic Overlay Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/90 via-[#0B0B0C]/40 to-transparent transition-opacity duration-300 group-hover:opacity-85" />

                {/* Badge Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#0B0B0C] backdrop-blur-md">
                    {cat.badge || cat.count}
                  </span>
                </div>

                {/* Category Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 z-10 flex flex-col justify-end text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase">
                        CAT 0{idx + 1}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white group-hover:translate-x-1 transition-transform">
                        {cat.name}
                      </h3>
                    </div>

                    {/* Arrow Button */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0B0B0C] shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#F4F4F4]">
                      <FiArrowRight className="h-4 w-4" />
                    </div>
                  </div>

                  <p className="mt-2 text-xs text-zinc-300 line-clamp-2 leading-relaxed opacity-90">
                    {cat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4.C TRENDING PRODUCTS SECTION */}
      <section id="trending-section" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E5E5] pb-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#A3A3A3]">
              02 / MOST DESIRED
            </span>
            <h2 className="text-3xl font-black text-[#0B0B0C] tracking-tight mt-1">
              Trending Products
            </h2>
            <p className="text-xs text-[#737373] mt-1">
              Currently capturing the attention of discerning collectors and minimalists.
            </p>
          </div>

          <Link
            to="/shop?sort=popularity"
            className="inline-flex items-center gap-2 rounded-full border border-[#0B0B0C] bg-transparent px-5 py-2.5 text-xs font-black uppercase tracking-wider text-[#0B0B0C] transition hover:bg-[#0B0B0C] hover:text-white"
          >
            <span>View All Products</span>
            <FiArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <ProductGridSkeleton count={8} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard
                key={product._id || product.id}
                product={product}
                onWishlistToggle={() => handleWishlistToggle(product)}
                onAddToCart={() => handleAddToCart(product)}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        )}
      </section>

      {/* 4.D PROMOTIONAL BANNER (Midnight Black Section with White Typography) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#0B0B0C] text-white border border-[#242424] px-8 py-16 md:px-16 md:py-20 shadow-2xl">
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-white/[0.04] blur-[80px] pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-white">
              ✦ Manifesto
            </span>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
              Good Things.{' '}
              <span className="block text-zinc-400 font-light italic">
                Better Choices.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
              Discover products that make everyday living better. We believe true luxury lies in simplicity, uncompromised materials, and deliberate curation.
            </p>

            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-black text-[#0B0B0C] shadow-xl transition-all duration-300 hover:bg-[#F4F4F4] hover:scale-105 active:scale-95"
              >
                Shop Now
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Decorative Corner Monogram */}
          <div className="absolute right-8 bottom-8 text-8xl font-black text-white/[0.03] select-none pointer-events-none hidden md:block">
            SPHERE
          </div>
        </div>
      </section>

      {/* 4.E FEATURED COLLECTIONS (Horizontal Scrolling / Tabs) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E5E5E5] pb-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#A3A3A3]">
              03 / SIGNATURE EDITIONS
            </span>
            <h2 className="text-3xl font-black text-[#0B0B0C] tracking-tight mt-1">
              Featured Collections
            </h2>
            <p className="text-xs text-[#737373] mt-1">
              Filter through distinct thematic series curated by our design studio.
            </p>
          </div>

          {/* Collection Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'trending', label: 'Trending Now' },
              { id: 'bestSellers', label: 'Best Sellers' },
              { id: 'newArrivals', label: 'New Arrivals' },
              { id: 'exclusive', label: 'Exclusive Deals' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCollectionTab(tab.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all duration-200 ${
                  activeCollectionTab === tab.id
                    ? 'bg-[#0B0B0C] text-white shadow-md'
                    : 'bg-[#F4F4F4] text-[#242424] hover:bg-[#E5E5E5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Collection Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collectionProducts.slice(0, 4).map((product) => (
            <ProductCard
              key={product._id || product.id}
              product={product}
              onWishlistToggle={() => handleWishlistToggle(product)}
              onAddToCart={() => handleAddToCart(product)}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* 4.F WHY SHOPSPHERE? SECTION (Minimal Icons & Concise Descriptions) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 border-t border-[#E5E5E5]">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#A3A3A3]">
            STANDARDS & INTEGRITY
          </span>
          <h2 className="text-3xl font-black text-[#0B0B0C] tracking-tight">
            Why ShopSphere?
          </h2>
          <p className="text-xs text-[#737373] leading-relaxed">
            Constructed with deliberate care to guarantee a frictionless and elevated shopping journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            {
              icon: FiLayers,
              title: 'Wide Selection',
              desc: 'Nine meticulously curated categories spanning everyday essentials to fine living.'
            },
            {
              icon: FiShield,
              title: 'Secure Shopping',
              desc: 'End-to-end encrypted transactions with industry-standard privacy protocols.'
            },
            {
              icon: FiRefreshCw,
              title: 'Easy Returns',
              desc: 'Generous 30-day effortless return window with complimentary collection.'
            },
            {
              icon: FiCompass,
              title: 'Smart Discovery',
              desc: 'Refined faceted filtering and instant predictive search across our entire catalogue.'
            },
            {
              icon: FiTruck,
              title: 'Fast Delivery',
              desc: 'Priority insured dispatch arriving within 48 hours in sustainable packaging.'
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group flex flex-col justify-between rounded-xl border border-[#E5E5E5] bg-white p-6 transition-all duration-300 hover:border-[#0B0B0C] hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F4F4F4] text-[#0B0B0C] transition-colors group-hover:bg-[#0B0B0C] group-hover:text-white mb-6">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0B0B0C]">{item.title}</h4>
                  <p className="mt-2 text-xs text-[#737373] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4.G NEWSLETTER SECTION */}
      <section className="bg-[#F4F4F4] border-y border-[#E5E5E5] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#0B0B0C]">
            <FiMail className="h-3 w-3" /> The Dispatch
          </span>

          <h2 className="text-3xl sm:text-4xl font-black text-[#0B0B0C] tracking-tight">
            Stay Ahead of the Trends.
          </h2>

          <p className="text-sm text-[#737373] max-w-lg mx-auto leading-relaxed">
            Get updates on new arrivals, exclusive offers, and handpicked collections. Delivered once weekly with editorial restraint.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 pt-2">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address..."
              required
              className="flex-1 rounded-full border border-[#E5E5E5] bg-white px-5 py-3.5 text-xs text-[#0B0B0C] placeholder-[#A3A3A3] outline-none transition focus:border-[#0B0B0C] shadow-xs"
            />
            <button
              type="submit"
              className="rounded-full bg-[#0B0B0C] px-8 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#171717] active:scale-95 shrink-0"
            >
              Subscribe
            </button>
          </form>

          {subscribed && (
            <p className="text-xs font-bold text-[#0B0B0C] flex items-center justify-center gap-1.5">
              <FiCheck className="h-4 w-4" /> You're on the list. Welcome to ShopSphere.
            </p>
          )}

          <p className="text-[11px] text-[#A3A3A3]">
            By subscribing, you agree to our Privacy Policy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};

export default Home;
