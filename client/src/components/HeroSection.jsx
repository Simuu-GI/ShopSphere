import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiArrowDown, FiShield } from 'react-icons/fi';
import { motion } from 'framer-motion';
import HeroLightShape from './HeroLightShape';

const HeroSection = () => {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    setMousePos({
      x: (clientX / window.innerWidth - 0.5) * 20,
      y: (clientY / window.innerHeight - 0.5) * 20,
    });
  };

  const scrollToTrending = () => {
    const el = document.getElementById('trending-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/shop?sort=popularity');
    }
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-[90vh] md:min-h-[92vh] overflow-hidden bg-[#0B0B0C] text-white flex flex-col justify-between border-b border-[#242424]"
    >
      {/* Ambient Subtle Radial Glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full bg-white/[0.03] blur-[140px] pointer-events-none"
        style={{
          transform: `translate(calc(-50% + ${mousePos.x * 0.4}px), calc(-50% + ${mousePos.y * 0.4}px))`,
        }}
      />

      {/* Luxury Monochromatic Accents */}
      <div className="absolute top-12 left-12 text-zinc-700 text-xs font-mono tracking-widest hidden lg:block select-none">
        EDITION 01 / 2026 — MONOCHROME SERIES
      </div>
      <div className="absolute top-12 right-12 text-zinc-700 text-xs font-mono tracking-widest hidden lg:block select-none">
        DESIGNED FOR DISCERNING TASTE
      </div>

      {/* Main Hero Container */}
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-28 sm:px-6 lg:px-8 w-full z-10 my-auto">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Editorial Headline & Actions (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            {/* Minimalist Pill Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white">
                ShopSphere Monochromatic Edit
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] text-white">
              Everything You Love.{' '}
              <span className="block text-zinc-400 font-light italic">
                One Destination.
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-zinc-400 font-normal">
              A meticulously curated multi-category destination. Sourcing exceptional artisanal groceries, architectural footwear, minimalist apparel, fine stationery, and modernist home furnishings.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* Primary CTA: White button with black text */}
              <Link
                to="/shop"
                className="group inline-flex items-center gap-3 rounded-full bg-[#FFFFFF] px-8 py-4 text-sm font-black text-[#0B0B0C] shadow-2xl transition-all duration-300 hover:bg-[#F4F4F4] hover:scale-[1.03] active:scale-95"
              >
                Explore Collection
                <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {/* Secondary CTA: Soft black button with subtle white border */}
              <button
                onClick={scrollToTrending}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#171717] px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/40 active:scale-95"
              >
                <span>Discover What's Trending</span>
                <FiArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1 text-zinc-400 group-hover:text-white" />
              </button>
            </div>

            {/* Trust Metrics Bar */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#242424] max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white tracking-tight">09</p>
                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 mt-0.5">
                  Curated Categories
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white tracking-tight">100%</p>
                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 mt-0.5">
                  Verified Quality
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white tracking-tight">48hr</p>
                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 mt-0.5">
                  Express Delivery
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visually Striking Product / Lifestyle Image (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-5 flex justify-center"
            style={{
              transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
            }}
          >
            {/* Editorial Showcase Frame */}
            <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#171717]/80 p-5 backdrop-blur-xl shadow-2xl">
              {/* Product Visual */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#0B0B0C]">
                <img
                  src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80"
                  alt="Architectural Footwear & Living"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/80 via-transparent to-transparent" />

                {/* Floating Category Tag */}
                <div className="absolute top-4 left-4 rounded-full bg-[#0B0B0C]/80 border border-white/20 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                  ✦ Iconic Series
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-400">
                    Featured Arrival
                  </span>
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    Architectural Leather Footwear
                  </h3>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-sm font-black text-white">₹18,500</span>
                    <span className="text-[11px] font-bold text-zinc-400">Handcrafted in Civitanova</span>
                  </div>
                </div>
              </div>

              {/* Floating Monochromatic Badge */}
              <div className="mt-4 flex items-center justify-between pt-1 text-xs text-zinc-400">
                <span className="flex items-center gap-1.5 font-medium">
                  <FiShield className="text-white h-3.5 w-3.5" /> Authentic Guarantee
                </span>
                <span className="font-mono text-zinc-500">SS-REF #0928</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Signature White Fluted Light Shape from User's Reference Image */}
      <HeroLightShape />
    </section>
  );
};

export default HeroSection;
