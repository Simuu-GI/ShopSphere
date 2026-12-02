import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCheck, FiMinus, FiShoppingBag } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { toast } from 'react-toastify';

const ProductCompareModal = ({ products = [], isOpen, onClose, onRemoveCompare }) => {
  const dispatch = useDispatch();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative z-10 w-full max-w-5xl overflow-hidden rounded-3xl bg-white p-6 shadow-2xl border border-zinc-200 dark:border-white/10 dark:bg-[#121214] dark:text-white"
        >
          <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-white/10">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Product Comparison</h3>
              <p className="text-xs text-gray-500 dark:text-zinc-400">Compare features, specifications, and pricing side by side</p>
            </div>
            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 dark:bg-white/10 dark:text-white"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>

          {products.length === 0 ? (
            <div className="py-12 text-center text-gray-500 dark:text-zinc-400">No products selected for comparison.</div>
          ) : (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-white/10">
                    <th className="p-3 font-semibold text-gray-500 dark:text-zinc-400 w-1/4">Product</th>
                    {products.map((p) => (
                      <th key={p._id || p.id} className="p-3 w-1/4 min-w-[200px]">
                        <div className="relative flex flex-col items-center text-center">
                          <button
                            onClick={() => onRemoveCompare(p._id || p.id)}
                            className="absolute -top-2 -right-2 text-gray-400 hover:text-red-500"
                          >
                            <FiX className="h-4 w-4" />
                          </button>
                          <img
                            src={p.image || p.images?.[0]}
                            alt={p.name}
                            className="h-24 w-24 rounded-2xl object-cover mb-2 bg-zinc-100 dark:bg-white/5"
                          />
                          <h4 className="font-bold text-gray-900 line-clamp-1 dark:text-white">{p.name}</h4>
                          <span className="text-zinc-900 font-black dark:text-white">
                            ₹{p.price?.toLocaleString()}
                          </span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-white/10">
                  <tr>
                    <td className="p-3 font-medium text-gray-500 dark:text-zinc-400">Category</td>
                    {products.map((p) => (
                      <td key={p._id || p.id} className="p-3 text-center capitalize font-semibold">
                        {p.category}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-gray-500 dark:text-zinc-400">Rating</td>
                    {products.map((p) => (
                      <td key={p._id || p.id} className="p-3 text-center font-bold">
                        ★ {p.rating || 4.8}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-gray-500 dark:text-zinc-400">Action</td>
                    {products.map((p) => (
                      <td key={p._id || p.id} className="p-3 text-center">
                        <button
                          onClick={() => {
                            dispatch(addToCart({ productId: p._id || p.id, quantity: 1 }));
                            toast.success(`${p.name} added to cart!`);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0B0C] px-4 py-2 text-xs font-bold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200"
                        >
                          <FiShoppingBag /> Add
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProductCompareModal;
