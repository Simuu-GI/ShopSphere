import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiStar, FiHeart, FiShoppingBag, FiCheck, FiRotateCw, FiShield, FiTruck } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist } from '../store/wishlistSlice';
import { toast } from 'react-toastify';

const QuickViewModal = ({ product, isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { wishlist } = useSelector((state) => state.wishlist);
  const [selectedImage, setSelectedImage] = useState(0);
  const [is360Mode, setIs360Mode] = useState(false);
  const [rotationDegree, setRotationDegree] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const isWishlisted = wishlist?.some((id) => id === product._id || id === product.id);
  const images = product.images?.length > 0 ? product.images : [product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'];

  const handleAddToCart = () => {
    dispatch(addToCart({ productId: product._id || product.id, quantity })).then(() => {
      toast.success(`${product.name} added to cart!`);
      onClose();
    });
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product._id || product.id));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-zinc-200 dark:border-white/10 dark:bg-[#121214] dark:text-white"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100/80 text-gray-700 transition hover:bg-gray-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            >
              <FiX className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Media Section */}
              <div className="relative bg-zinc-100 p-6 flex flex-col justify-between dark:bg-white/5">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white shadow-xs dark:bg-[#18181B] dark:border dark:border-white/10">
                  {is360Mode ? (
                    <div className="flex h-full w-full flex-col items-center justify-center p-4">
                      <div
                        className="relative h-full w-full cursor-grab active:cursor-grabbing transition-transform"
                        style={{ transform: `rotateY(${rotationDegree}deg)` }}
                        onMouseMove={(e) => {
                          if (e.buttons === 1) {
                            setRotationDegree((prev) => (prev + e.movementX) % 360);
                          }
                        }}
                      >
                        <img
                          src={images[selectedImage]}
                          alt={product.name}
                          className="h-full w-full object-contain pointer-events-none select-none"
                        />
                      </div>
                      <p className="mt-2 text-xs font-semibold text-gray-500 flex items-center gap-1">
                        <FiRotateCw className="animate-spin" /> Drag horizontally to rotate 360°
                      </p>
                    </div>
                  ) : (
                    <img
                      src={images[selectedImage]}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  )}

                  <button
                    onClick={() => setIs360Mode(!is360Mode)}
                    className={`absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold shadow-md transition ${
                      is360Mode
                        ? 'bg-[#0B0B0C] text-white dark:bg-white dark:text-[#0B0B0C]'
                        : 'bg-white/90 text-gray-800 backdrop-blur-xs hover:bg-white dark:bg-black/70 dark:text-white'
                    }`}
                  >
                    <FiRotateCw className="h-3.5 w-3.5" /> 360° Preview
                  </button>
                </div>

                {/* Thumbnails */}
                {images.length > 1 && (
                  <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                    {images.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setSelectedImage(index);
                          setIs360Mode(false);
                        }}
                        className={`h-14 w-14 overflow-hidden rounded-xl border-2 transition ${
                          selectedImage === index
                            ? 'border-black dark:border-white ring-2 ring-black/20 dark:ring-white/30'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info Section */}
              <div className="flex flex-col justify-between p-8">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:bg-white/10 dark:text-zinc-200">
                      {product.category || 'Luxury'}
                    </span>
                    {product.isFeatured && (
                      <span className="rounded-full bg-black text-white px-3 py-1 text-xs font-bold dark:bg-white dark:text-black">
                        ★ Featured
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 text-2xl font-extrabold text-gray-900 dark:text-white">
                    {product.name}
                  </h2>

                  {/* Rating */}
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <FiStar
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating || 4.8)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-gray-300 dark:text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                      {product.rating || 4.8}
                    </span>
                    <span className="text-xs text-gray-400">({product.numReviews || 24} reviews)</span>
                  </div>

                  {/* Price */}
                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="text-3xl font-black text-zinc-900 dark:text-white">
                      ₹{product.price?.toLocaleString()}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="text-lg text-gray-400 line-through">
                        ₹{product.originalPrice?.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-zinc-400 line-clamp-3">
                    {product.description ||
                      'Crafted with uncompromising precision and premium materials. Designed for longevity and elegance.'}
                  </p>

                  <div className="mt-6 space-y-2 border-t border-zinc-100 pt-4 dark:border-white/10 text-xs text-gray-500 dark:text-zinc-400">
                    <div className="flex items-center gap-2">
                      <FiTruck className="text-zinc-900 dark:text-white" />
                      <span>Complimentary Express Shipping over ₹999</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiShield className="text-zinc-900 dark:text-white" />
                      <span>2-Year Authentic Manufacturer Warranty</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex items-center gap-4">
                  {/* Quantity */}
                  <div className="flex items-center rounded-2xl border border-gray-200 bg-gray-50 p-1 dark:border-white/10 dark:bg-white/5">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="h-9 w-9 text-base font-bold text-gray-600 hover:text-black dark:text-zinc-300 dark:hover:text-white"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-gray-900 dark:text-white">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="h-9 w-9 text-base font-bold text-gray-600 hover:text-black dark:text-zinc-300 dark:hover:text-white"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#0B0B0C] py-3.5 font-bold text-white shadow-lg transition hover:bg-zinc-800 dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200"
                  >
                    <FiShoppingBag /> Add to Cart
                  </button>

                  <button
                    onClick={handleWishlist}
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition ${
                      isWishlisted
                        ? 'border-red-200 bg-red-50 text-red-500'
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-white/15 dark:text-white dark:hover:bg-white/10'
                    }`}
                  >
                    <FiHeart className={`h-5 w-5 ${isWishlisted ? 'fill-red-500' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default QuickViewModal;
