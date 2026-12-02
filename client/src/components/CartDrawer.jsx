import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiTrash2, FiShoppingBag, FiArrowRight, FiPlus, FiMinus, FiShield, FiTruck } from 'react-icons/fi';
import { useSelector, useDispatch } from 'react-redux';
import { updateCartItem, removeFromCart, clearCart } from '../store/cartSlice';
import { useNavigate } from 'react-router-dom';

const CartDrawer = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems, subtotal } = useSelector((state) => state.cart);

  const freeShippingThreshold = 999;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = freeShippingThreshold - subtotal;

  const handleQuantity = (productId, newQty) => {
    if (newQty < 1) return;
    dispatch(updateCartItem({ productId, quantity: newQty }));
  };

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs"
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:bg-[#121214] dark:border-l dark:border-white/10 dark:text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-5 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-[#0B0B0C] dark:bg-white/10 dark:text-white">
                  <FiShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold tracking-tight">Your Cart</h2>
                  <p className="text-xs text-gray-500 dark:text-zinc-400">{cartItems.length} items selected</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Meter */}
            <div className="bg-zinc-100 px-6 py-3.5 dark:bg-white/5">
              <div className="flex items-center justify-between text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                <span className="flex items-center gap-1.5">
                  <FiTruck className="h-4 w-4" />
                  {remainingForFreeShipping <= 0 ? (
                    <span>🎉 You unlocked <strong>FREE Shipping!</strong></span>
                  ) : (
                    <span>Add <strong>₹{remainingForFreeShipping.toFixed(0)}</strong> more for FREE shipping</span>
                  )}
                </span>
                <span>{progressPercent.toFixed(0)}%</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                <div
                  className="h-full bg-[#0B0B0C] transition-all duration-500 dark:bg-white"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-zinc-100 text-[#0B0B0C] dark:bg-white/10 dark:text-white">
                    <FiShoppingBag className="h-10 w-10" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Your cart is empty</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-zinc-400 max-w-xs">
                    Explore our luxury collection and find products curated just for you.
                  </p>
                  <button
                    onClick={() => {
                      onClose();
                      navigate('/shop');
                    }}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0B0B0C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200 shadow-md"
                  >
                    Start Shopping <FiArrowRight />
                  </button>
                </div>
              ) : (
                cartItems.map((item) => {
                  const product = item.product || item;
                  return (
                    <motion.div
                      key={product._id || product.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      className="flex gap-4 rounded-2xl border border-zinc-200/80 bg-white p-3 shadow-xs dark:border-white/10 dark:bg-white/5"
                    >
                      <img
                        src={product.image || product.images?.[0]}
                        alt={product.name}
                        className="h-20 w-20 rounded-xl object-cover bg-zinc-100 dark:bg-white/5"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="text-sm font-bold text-gray-900 line-clamp-1 dark:text-white">
                              {product.name}
                            </h4>
                            <button
                              onClick={() => handleRemove(product._id || product.id)}
                              className="text-gray-400 hover:text-red-500 transition"
                            >
                              <FiTrash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="text-xs text-gray-500 dark:text-zinc-400 capitalize">{product.category}</p>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1.5 text-zinc-900 font-black text-sm dark:text-white">
                            ₹{(product.price * (item.quantity || 1)).toLocaleString()}
                          </div>

                          <div className="flex items-center rounded-lg border border-gray-200 bg-gray-50 dark:border-white/10 dark:bg-white/10">
                            <button
                              onClick={() => handleQuantity(product._id || product.id, (item.quantity || 1) - 1)}
                              className="px-2 py-1 text-gray-600 hover:text-black dark:text-zinc-300 dark:hover:text-white"
                            >
                              <FiMinus className="h-3 w-3" />
                            </button>
                            <span className="px-2 text-xs font-bold text-gray-800 dark:text-zinc-200">
                              {item.quantity || 1}
                            </span>
                            <button
                              onClick={() => handleQuantity(product._id || product.id, (item.quantity || 1) + 1)}
                              className="px-2 py-1 text-gray-600 hover:text-black dark:text-zinc-300 dark:hover:text-white"
                            >
                              <FiPlus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Cart Footer / Checkout CTA */}
            {cartItems.length > 0 && (
              <div className="border-t border-zinc-200 bg-zinc-50 p-6 dark:border-white/10 dark:bg-[#121214]">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm text-gray-500 dark:text-zinc-400">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-900 dark:text-white">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 dark:text-zinc-400">
                    <span>Shipping</span>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                      {remainingForFreeShipping <= 0 ? 'FREE' : '₹99'}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-gray-900 dark:text-white border-t border-zinc-200 pt-2 dark:border-white/10">
                    <span>Total</span>
                    <span className="text-zinc-900 font-black dark:text-white">
                      ₹{(subtotal + (remainingForFreeShipping <= 0 ? 0 : 99)).toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    navigate('/checkout');
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0B0B0C] py-4 text-base font-bold text-white shadow-lg transition hover:bg-zinc-800 dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200"
                >
                  Proceed to Checkout <FiArrowRight className="h-5 w-5" />
                </button>

                <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-400">
                  <FiShield className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                  <span>256-bit Encrypted Checkout</span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
