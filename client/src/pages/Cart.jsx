import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { updateCartItem, removeFromCart, clearCart } from '../store/cartSlice';
import { FiTrash2, FiShoppingBag, FiArrowRight, FiShield, FiTag, FiTruck, FiChevronLeft } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { getCategoryName, getProductImage } from '../utils/productUtils';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems, subtotal } = useSelector((state) => state.cart);

  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);

  const freeShippingThreshold = 999;
  const shippingFee = subtotal > freeShippingThreshold || subtotal === 0 ? 0 : 99;
  const tax = Math.round(subtotal * 0.05); // 5% estimated tax
  const totalAmount = Math.max(0, subtotal + shippingFee + tax - discountAmount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'LUXURY15' || couponCode.toUpperCase() === 'SPHERE15') {
      const disc = Math.round(subtotal * 0.15);
      setDiscountAmount(disc);
      toast.success('Coupon applied: 15% discount granted');
    } else {
      toast.error('Invalid coupon code. Try SPHERE15 for 15% off.');
    }
  };

  const handleQuantityChange = (productId, newQty) => {
    if (newQty < 1) return;
    dispatch(updateCartItem({ productId, quantity: newQty }));
  };

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId));
    toast.info('Item removed from cart');
  };

  return (
    <div className="bg-white min-h-screen text-[#0B0B0C] pb-24">
      {/* Header */}
      <div className="border-b border-[#E5E5E5] bg-[#F4F4F4] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#737373]">
                YOUR ORDER
              </span>
              <h1 className="text-3xl font-black text-[#0B0B0C] tracking-tight mt-1">
                Shopping Cart ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
              </h1>
            </div>

            {cartItems.length > 0 && (
              <button
                onClick={() => dispatch(clearCart())}
                className="text-xs font-bold text-red-600 hover:underline self-start sm:self-auto"
              >
                Clear Entire Bag
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {cartItems.length === 0 ? (
          /* Attractive Empty State */
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E5E5E5] bg-[#F4F4F4] py-24 text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#0B0B0C] shadow-sm">
              <FiShoppingBag className="h-8 w-8" />
            </div>
            <h2 className="text-xl font-bold text-[#0B0B0C]">Your bag is currently empty</h2>
            <p className="mt-1 text-xs text-[#737373] max-w-sm">
              Explore our 9 curated categories and add pieces to your shopping cart.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0B0B0C] px-8 py-3.5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#171717]"
            >
              Explore Catalogue <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Items Column (8 cols) */}
            <div className="space-y-4 lg:col-span-8">
              {/* Free Shipping Alert Bar */}
              <div className="rounded-xl border border-[#E5E5E5] bg-[#F4F4F4] p-4 text-xs">
                <div className="flex items-center justify-between font-bold text-[#0B0B0C] mb-2">
                  <span className="flex items-center gap-2">
                    <FiTruck className="h-4 w-4" />
                    {subtotal >= freeShippingThreshold
                      ? 'You have unlocked Free Express Shipping'
                      : `Add ₹${(freeShippingThreshold - subtotal).toLocaleString()} more for Free Shipping`}
                  </span>
                  <span>{Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100))}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#E5E5E5] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0B0B0C] transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="divide-y divide-[#E5E5E5] rounded-xl border border-[#E5E5E5] bg-white">
                {cartItems.map((item) => {
                  const product = item.product || item;
                  const pId = product._id || product.id || item.productId;
                  const unitPrice = product.price || 0;
                  const itemTotal = unitPrice * (item.quantity || 1);
                  const img = getProductImage(product);

                  return (
                    <div key={pId} className="flex flex-col sm:flex-row items-center gap-4 p-5">
                      <img
                        src={img}
                        alt={product.name}
                        onClick={() => navigate(`/product/${pId}`)}
                        className="h-24 w-24 rounded-lg object-cover bg-[#F4F4F4] shrink-0 cursor-pointer"
                      />

                      <div className="flex-1 space-y-1 w-full">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#737373]">
                          {getCategoryName(product)}
                        </span>
                        <h3
                          onClick={() => navigate(`/product/${pId}`)}
                          className="text-sm font-bold text-[#0B0B0C] hover:underline cursor-pointer line-clamp-1"
                        >
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#737373]">
                          Unit Price: ₹{unitPrice.toLocaleString()}
                        </p>
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center rounded-lg border border-[#E5E5E5] bg-[#F4F4F4] p-0.5">
                        <button
                          onClick={() => handleQuantityChange(pId, Math.max(1, (item.quantity || 1) - 1))}
                          className="h-8 w-8 font-bold text-[#0B0B0C] hover:bg-white rounded-md transition"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-[#0B0B0C]">
                          {item.quantity || 1}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(pId, (item.quantity || 1) + 1)}
                          className="h-8 w-8 font-bold text-[#0B0B0C] hover:bg-white rounded-md transition"
                        >
                          +
                        </button>
                      </div>

                      {/* Item Total */}
                      <div className="text-right min-w-[90px]">
                        <span className="text-sm font-black text-[#0B0B0C]">
                          ₹{itemTotal.toLocaleString()}
                        </span>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => handleRemove(pId)}
                        className="p-2 text-[#A3A3A3] hover:text-red-600 transition"
                        title="Remove item"
                      >
                        <FiTrash2 className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Continue Shopping Button */}
              <div className="pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#0B0B0C] hover:underline"
                >
                  <FiChevronLeft className="h-4 w-4" /> Continue Shopping
                </Link>
              </div>
            </div>

            {/* Right Summary Column (4 cols) */}
            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-xs space-y-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0B0B0C] border-b border-[#E5E5E5] pb-3">
                  Order Summary
                </h3>

                <div className="space-y-2.5 text-xs text-[#242424]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shippingFee === 0 ? <strong className="text-emerald-700">Free</strong> : `₹${shippingFee}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Tax (5%)</span>
                    <span>₹{tax.toLocaleString()}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-bold">
                      <span>Discount (15%)</span>
                      <span>-₹{discountAmount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="border-t border-[#E5E5E5] pt-3 flex justify-between text-base font-black text-[#0B0B0C]">
                    <span>Total Amount</span>
                    <span>₹{totalAmount.toLocaleString()}</span>
                  </div>
                </div>

                {/* Coupon Input */}
                <form onSubmit={handleApplyCoupon} className="pt-2 flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Promo Code (SPHERE15)"
                    className="flex-1 rounded-lg border border-[#E5E5E5] bg-[#F4F4F4] px-3 py-2 text-xs outline-none focus:border-[#0B0B0C] uppercase"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0B0B0C] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#171717]"
                  >
                    Apply
                  </button>
                </form>

                {/* Proceed to Checkout Button */}
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#0B0B0C] py-4 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#171717] active:scale-95"
                >
                  Proceed to Checkout <FiArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Security Pill */}
              <div className="flex items-center justify-center gap-2 text-[11px] text-[#737373]">
                <FiShield className="h-4 w-4 text-[#0B0B0C]" />
                <span>256-Bit Bank-Grade SSL Secure Checkout</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
