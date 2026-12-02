import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiCompass, FiAward, FiLayers } from 'react-icons/fi';
import { categories } from '../data/products';

const About = () => {
  return (
    <div className="bg-white min-h-screen text-[#0B0B0C] pb-24">
      {/* Editorial Header */}
      <div className="border-b border-[#E5E5E5] bg-[#0B0B0C] text-white py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-[11px] font-mono uppercase tracking-[0.2em] text-white">
            ✦ STUDIO PHILOSOPHY
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
            Restraint as Luxury.{' '}
            <span className="block text-zinc-400 font-light italic">
              Form as Purpose.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-400 font-normal leading-relaxed">
            ShopSphere was founded in Copenhagen and Tokyo with a singular ambition: to build an uncompromising multi-category ecosystem where everyday necessities meet architectural discipline.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 space-y-20">
        {/* Core Principles */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3 p-6 rounded-xl border border-[#E5E5E5] bg-[#F4F4F4]">
            <span className="text-xs font-mono font-bold text-[#A3A3A3]">01 / INTEGRITY</span>
            <h3 className="text-lg font-black text-[#0B0B0C]">Pure Materials</h3>
            <p className="text-xs text-[#737373] leading-relaxed">
              From cold-fermented sourdough starters to virgin Merino wool and Toray carbon fibers, we reject synthetic compromises.
            </p>
          </div>

          <div className="space-y-3 p-6 rounded-xl border border-[#E5E5E5] bg-[#F4F4F4]">
            <span className="text-xs font-mono font-bold text-[#A3A3A3]">02 / REDUCTION</span>
            <h3 className="text-lg font-black text-[#0B0B0C]">Visual Silence</h3>
            <p className="text-xs text-[#737373] leading-relaxed">
              Our monochromatic visual identity strips away commercial clutter, allowing product form, texture, and natural color to command attention.
            </p>
          </div>

          <div className="space-y-3 p-6 rounded-xl border border-[#E5E5E5] bg-[#F4F4F4]">
            <span className="text-xs font-mono font-bold text-[#A3A3A3]">03 / CURATION</span>
            <h3 className="text-lg font-black text-[#0B0B0C]">Nine Disciplines</h3>
            <p className="text-xs text-[#737373] leading-relaxed">
              Rather than overwhelming with thousands of mediocre SKUs, our team hand-selects only the definitive benchmarks across 9 essential categories.
            </p>
          </div>
        </section>

        {/* The 9 Categories Overview */}
        <section className="space-y-8">
          <div className="border-b border-[#E5E5E5] pb-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#A3A3A3]">
              THE PORTFOLIO
            </span>
            <h2 className="text-3xl font-black text-[#0B0B0C] tracking-tight mt-1">
              Nine Curated Departments
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {categories.map((cat, idx) => (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.slug}`}
                className="group p-5 rounded-lg border border-[#E5E5E5] bg-white hover:border-[#0B0B0C] hover:shadow-md transition"
              >
                <span className="text-[10px] font-mono text-[#A3A3A3]">DEP 0{idx + 1}</span>
                <h4 className="text-base font-black text-[#0B0B0C] group-hover:underline mt-0.5">
                  {cat.name}
                </h4>
                <p className="text-xs text-[#737373] mt-1 line-clamp-2">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Commitment Banner */}
        <section className="rounded-2xl bg-[#0B0B0C] text-white p-10 md:p-14 text-center space-y-6">
          <h2 className="text-3xl font-black tracking-tight text-white">
            Ready to explore the collection?
          </h2>
          <p className="text-sm text-zinc-400 max-w-lg mx-auto">
            Discover all 9 categories with express 48-hour delivery, insured packaging, and effortless 30-day returns.
          </p>
          <div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-xs font-black uppercase tracking-wider text-[#0B0B0C] transition hover:bg-[#F4F4F4]"
            >
              Explore Catalogue <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
