import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiX, FiMic, FiArrowRight, FiTrendingUp, FiShoppingBag } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { products as allDataProducts } from '../data/products';

const popularSearches = [
  'Cold-Pressed Olive Oil',
  'Ceremonial Matcha',
  'Minimalist Sneakers',
  'Wool Trench Coat',
  'Machined Brass Pen',
  'Heritage Sourdough',
  'Cast-Iron Kettlebell',
  'Solid Oak Armchair',
  'Japanese Juniper Bonsai',
  'Monochromatic Spaces Book'
];

const SmartSearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const navigate = useNavigate();
  const { products } = useSelector((state) => state.products);

  const productCatalog = products?.length > 0 ? products : allDataProducts;

  const filteredProducts = query.trim()
    ? productCatalog.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category?.toLowerCase().includes(query.toLowerCase()) ||
          p.brand?.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice recognition is not supported in this browser.');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
    };
    recognition.start();
  };

  const handleSelectProduct = (id) => {
    onClose();
    navigate(`/product/${id}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onClose();
      navigate(`/shop?search=${encodeURIComponent(query)}`);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 sm:pt-24">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-zinc-200 dark:border-white/10 dark:bg-[#121214] dark:text-white"
          >
            {/* Search Input Bar */}
            <form onSubmit={handleSearchSubmit} className="relative flex items-center border-b border-zinc-200 p-4 dark:border-white/10">
              <FiSearch className="ml-2 h-6 w-6 text-zinc-700 dark:text-zinc-300" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, luxury goods, categories..."
                autoFocus
                className="w-full bg-transparent px-4 text-lg font-medium text-gray-900 placeholder-gray-400 outline-none dark:text-white dark:placeholder-zinc-500"
              />

              <button
                type="button"
                onClick={handleVoiceSearch}
                className={`mr-2 flex h-9 w-9 items-center justify-center rounded-full transition ${
                  isListening
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20'
                }`}
                title="Voice Search"
              >
                <FiMic className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-white/10 dark:text-zinc-300 dark:hover:bg-white/20"
              >
                <FiX className="h-5 w-5" />
              </button>
            </form>

            {/* Results or Suggestions */}
            <div className="max-h-[60vh] overflow-y-auto p-6">
              {query.trim() ? (
                <div>
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                    Results ({filteredProducts?.length || 0})
                  </h4>
                  {filteredProducts?.length === 0 ? (
                    <p className="py-8 text-center text-gray-500">No products matching "{query}"</p>
                  ) : (
                    <div className="space-y-2">
                      {filteredProducts?.slice(0, 5).map((p) => (
                        <div
                          key={p._id || p.id}
                          onClick={() => handleSelectProduct(p._id || p.id)}
                          className="flex cursor-pointer items-center justify-between rounded-2xl p-3 hover:bg-zinc-100 transition dark:hover:bg-white/5"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={p.image || p.images?.[0]}
                              alt={p.name}
                              className="h-12 w-12 rounded-xl object-cover bg-zinc-100 dark:bg-white/5"
                            />
                            <div>
                              <h5 className="font-bold text-gray-900 text-sm dark:text-white">{p.name}</h5>
                              <p className="text-xs text-gray-500 capitalize dark:text-zinc-400">{p.category}</p>
                            </div>
                          </div>
                          <span className="font-black text-sm text-zinc-900 dark:text-white">
                            ₹{p.price?.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
                    <FiTrendingUp className="text-zinc-900 dark:text-white" /> Popular Searches
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="rounded-full bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-700 transition hover:bg-[#0B0B0C] hover:text-white dark:bg-white/5 dark:border dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white dark:hover:text-[#0B0B0C]"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SmartSearchModal;
