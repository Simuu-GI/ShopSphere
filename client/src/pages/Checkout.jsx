import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { clearCart } from '../store/cartSlice';
import { 
  FiCheckCircle, FiShield, FiCreditCard, FiTruck, 
  FiMapPin, FiCheck, FiArrowRight, FiArrowLeft, FiShoppingBag, FiDollarSign 
} from 'react-icons/fi';
import confetti from 'canvas-confetti';
import { toast } from 'react-toastify';

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems, subtotal } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  // Step state (1: Address, 2: Summary, 3: Payment, 4: Confirmation)
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState('');

  // 1. Delivery Address State
  const [address, setAddress] = useState({
    fullName: user?.name || 'Julian Vance',
    email: user?.email || 'julian@example.com',
    street: '42 Minimalist Boulevard, Suite 800',
    city: 'Mumbai',
    state: 'Maharashtra',
    zipCode: '400001',
    phone: '+91 98765 43210',
  });

  // 2. Shipping Delivery Option
  const [deliveryMethod, setDeliveryMethod] = useState('express'); // 'express' (free) | 'priority' (₹199)

  // 3. Payment Method
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'upi' | 'cod'
  const [cardDetails, setCardDetails] = useState({
    number: '•••• •••• •••• 4242',
    name: 'JULIAN VANCE',
    expiry: '08/28',
    cvv: '928'
  });
  const [upiId, setUpiId] = useState('julian@okaxis');

  // Calculations
  const shippingFee = deliveryMethod === 'priority' ? 199 : (subtotal > 999 ? 0 : 99);
  const tax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + shippingFee + tax;

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0B0B0C', '#737373', '#FFFFFF']
    });
  };

  const handlePlaceOrder = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
      setConfirmedOrderId(orderId);
      setIsSubmitting(false);
      setCurrentStep(4); // Order Confirmation
      dispatch(clearCart());
      triggerConfetti();
      toast.success('Order placed successfully!');
    }, 1200);
  };

  // STEP 4: ORDER CONFIRMATION SCREEN
  if (currentStep === 4) {
    return (
      <div className="bg-white min-h-[85vh] py-16 text-[#0B0B0C]">
        <div className="mx-auto max-w-2xl px-4 text-center space-y-6">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#0B0B0C] text-white shadow-xl">
            <FiCheckCircle className="h-10 w-10" />
          </div>

          <span className="inline-block rounded-full border border-[#E5E5E5] bg-[#F4F4F4] px-4 py-1 text-xs font-mono font-bold uppercase tracking-widest text-[#0B0B0C]">
            ORDER CONFIRMED #{confirmedOrderId}
          </span>

          <h1 className="text-3xl font-black text-[#0B0B0C] tracking-tight">
            Thank you for your purchase.
          </h1>

          <p className="text-xs text-[#737373] max-w-md mx-auto leading-relaxed">
            Your order has been placed and is being prepared with white-glove packaging. A confirmation receipt has been dispatched to <strong>{address.email}</strong>.
          </p>

          {/* Receipt Breakdown Card */}
          <div className="rounded-xl border border-[#E5E5E5] bg-[#F4F4F4] p-6 text-left text-xs space-y-3">
            <div className="flex justify-between border-b border-[#E5E5E5] pb-2 font-mono uppercase tracking-wider text-[#737373]">
              <span>Receipt Details</span>
              <span>ShopSphere Monochromatic</span>
            </div>

            <div className="flex justify-between">
              <span className="text-[#737373]">Recipient:</span>
              <span className="font-bold text-[#0B0B0C]">{address.fullName}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-[#737373]">Shipping To:</span>
              <span className="font-bold text-[#0B0B0C]">{address.street}, {address.city} - {address.zipCode}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-[#737373]">Estimated Dispatch:</span>
              <span className="font-bold text-emerald-800">Within 48 Hours</span>
            </div>

            <div className="flex justify-between">
              <span className="text-[#737373]">Payment Status:</span>
              <span className="font-bold text-[#0B0B0C]">Paid via {paymentMethod.toUpperCase()} (Simulated)</span>
            </div>

            <div className="flex justify-between text-sm font-black border-t border-[#E5E5E5] pt-3 text-[#0B0B0C]">
              <span>Total Charged:</span>
              <span>₹{grandTotal.toLocaleString()}</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link
              to="/orders"
              className="rounded-full bg-[#0B0B0C] px-8 py-3.5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#171717]"
            >
              View Order in Dashboard
            </Link>
            <Link
              to="/shop"
              className="rounded-full border border-[#E5E5E5] bg-white px-8 py-3.5 text-xs font-black uppercase tracking-wider text-[#0B0B0C] hover:bg-[#F4F4F4]"
            >
              Continue Browsing
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen text-[#0B0B0C] pb-24">
      {/* Header */}
      <div className="border-b border-[#E5E5E5] bg-[#F4F4F4] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#737373]">
                CHECKOUT PROCESS
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-[#0B0B0C] tracking-tight mt-0.5">
                Secure Checkout
              </h1>
            </div>

            {/* Step Indicators */}
            <div className="flex items-center gap-3">
              {[
                { step: 1, label: 'Delivery' },
                { step: 2, label: 'Summary' },
                { step: 3, label: 'Payment' },
              ].map((s) => (
                <div key={s.step} className="flex items-center gap-2">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition ${
                      currentStep >= s.step
                        ? 'bg-[#0B0B0C] text-white'
                        : 'border border-[#E5E5E5] bg-white text-[#A3A3A3]'
                    }`}
                  >
                    {currentStep > s.step ? <FiCheck className="h-3.5 w-3.5" /> : s.step}
                  </div>
                  <span className={`text-xs font-bold hidden sm:inline ${currentStep >= s.step ? 'text-[#0B0B0C]' : 'text-[#A3A3A3]'}`}>
                    {s.label}
                  </span>
                  {s.step < 3 && <div className="h-0.5 w-4 bg-[#E5E5E5] hidden sm:block" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Main Wizard Form Area (8 cols) */}
          <div className="space-y-6 lg:col-span-8">
            {/* STEP 1: DELIVERY ADDRESS */}
            {currentStep === 1 && (
              <div className="rounded-xl border border-[#E5E5E5] bg-white p-6 sm:p-8 space-y-6">
                <div className="border-b border-[#E5E5E5] pb-4">
                  <h2 className="text-lg font-black text-[#0B0B0C] flex items-center gap-2">
                    <FiMapPin /> Step 1: Delivery Address
                  </h2>
                  <p className="text-xs text-[#737373] mt-1">
                    Where would you like your curated order delivered?
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={address.fullName}
                      onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                      required
                      className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-xs text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={address.email}
                      onChange={(e) => setAddress({ ...address, email: e.target.value })}
                      required
                      className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-xs text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
                      Street Address
                    </label>
                    <input
                      type="text"
                      value={address.street}
                      onChange={(e) => setAddress({ ...address, street: e.target.value })}
                      required
                      className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-xs text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
                      City
                    </label>
                    <input
                      type="text"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      required
                      className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-xs text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
                      Postal Code / Zip
                    </label>
                    <input
                      type="text"
                      value={address.zipCode}
                      onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
                      required
                      className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-xs text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={address.phone}
                      onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                      required
                      className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-xs text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                    />
                  </div>
                </div>

                <div className="border-t border-[#E5E5E5] pt-4 flex justify-end">
                  <button
                    onClick={() => {
                      if (!address.fullName || !address.street || !address.city) {
                        toast.error('Please complete the address details');
                        return;
                      }
                      setCurrentStep(2);
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B0B0C] px-8 py-3.5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#171717]"
                  >
                    Continue to Order Summary <FiArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: ORDER SUMMARY REVIEW */}
            {currentStep === 2 && (
              <div className="rounded-xl border border-[#E5E5E5] bg-white p-6 sm:p-8 space-y-6">
                <div className="border-b border-[#E5E5E5] pb-4">
                  <h2 className="text-lg font-black text-[#0B0B0C] flex items-center gap-2">
                    <FiShoppingBag /> Step 2: Review Order Items
                  </h2>
                  <p className="text-xs text-[#737373] mt-1">
                    Please confirm your items and choose your shipping speed.
                  </p>
                </div>

                {/* Items in Checkout */}
                <div className="divide-y divide-[#E5E5E5]">
                  {cartItems.map((item) => {
                    const product = item.product || item;
                    const pId = product._id || product.id || item.productId;
                    return (
                      <div key={pId} className="flex items-center justify-between py-3 text-xs">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.images?.[0] || product.image}
                            alt={product.name}
                            className="h-14 w-14 rounded-md object-cover bg-[#F4F4F4]"
                          />
                          <div>
                            <p className="font-bold text-[#0B0B0C]">{product.name}</p>
                            <p className="text-[#737373]">Qty: {item.quantity || 1}</p>
                          </div>
                        </div>
                        <span className="font-bold text-[#0B0B0C]">
                          ₹{((product.price || 0) * (item.quantity || 1)).toLocaleString()}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Shipping Speed Selection */}
                <div className="space-y-3 border-t border-[#E5E5E5] pt-4">
                  <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
                    Select Delivery Speed
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('express')}
                      className={`flex flex-col p-4 rounded-lg border text-left transition ${
                        deliveryMethod === 'express' ? 'border-[#0B0B0C] bg-[#F4F4F4]' : 'border-[#E5E5E5] bg-white'
                      }`}
                    >
                      <span className="font-bold text-xs text-[#0B0B0C]">Standard Express</span>
                      <span className="text-[11px] text-[#737373] mt-0.5">Estimated 48-72 hours • Free</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('priority')}
                      className={`flex flex-col p-4 rounded-lg border text-left transition ${
                        deliveryMethod === 'priority' ? 'border-[#0B0B0C] bg-[#F4F4F4]' : 'border-[#E5E5E5] bg-white'
                      }`}
                    >
                      <span className="font-bold text-xs text-[#0B0B0C]">Priority White-Glove (+₹199)</span>
                      <span className="text-[11px] text-[#737373] mt-0.5">Guaranteed next-morning dispatch</span>
                    </button>
                  </div>
                </div>

                <div className="border-t border-[#E5E5E5] pt-4 flex justify-between">
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#737373] hover:text-[#0B0B0C]"
                  >
                    <FiArrowLeft className="h-4 w-4" /> Back to Address
                  </button>
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B0B0C] px-8 py-3.5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#171717]"
                  >
                    Proceed to Payment <FiArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: PAYMENT METHOD */}
            {currentStep === 3 && (
              <div className="rounded-xl border border-[#E5E5E5] bg-white p-6 sm:p-8 space-y-6">
                <div className="border-b border-[#E5E5E5] pb-4">
                  <h2 className="text-lg font-black text-[#0B0B0C] flex items-center gap-2">
                    <FiCreditCard /> Step 3: Payment Method
                  </h2>
                  <p className="text-xs text-[#737373] mt-1">
                    Select your preferred encrypted payment method (simulated).
                  </p>
                </div>

                {/* Method Tabs */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'card', label: 'Card Payment', icon: FiCreditCard },
                    { id: 'upi', label: 'Instant UPI', icon: FiCheckCircle },
                    { id: 'cod', label: 'Cash on Delivery', icon: FiDollarSign },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`flex flex-col items-center justify-center p-3 rounded-lg border text-xs font-bold transition ${
                        paymentMethod === m.id
                          ? 'border-[#0B0B0C] bg-[#0B0B0C] text-white shadow-xs'
                          : 'border-[#E5E5E5] bg-white text-[#737373] hover:bg-[#F4F4F4]'
                      }`}
                    >
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>

                {/* Credit Card Details Form */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4 rounded-lg border border-[#E5E5E5] bg-[#F4F4F4] p-5">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
                        Card Number
                      </label>
                      <input
                        type="text"
                        value={cardDetails.number}
                        onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                        className="w-full rounded-md border border-[#E5E5E5] bg-white px-3 py-2 text-xs font-mono text-[#0B0B0C] outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          value={cardDetails.name}
                          onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                          className="w-full rounded-md border border-[#E5E5E5] bg-white px-3 py-2 text-xs text-[#0B0B0C] outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
                            Expiry
                          </label>
                          <input
                            type="text"
                            value={cardDetails.expiry}
                            onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                            className="w-full rounded-md border border-[#E5E5E5] bg-white px-3 py-2 text-xs font-mono text-[#0B0B0C] outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
                            CVV
                          </label>
                          <input
                            type="password"
                            maxLength={4}
                            value={cardDetails.cvv}
                            onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                            className="w-full rounded-md border border-[#E5E5E5] bg-white px-3 py-2 text-xs font-mono text-[#0B0B0C] outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* UPI ID Form */}
                {paymentMethod === 'upi' && (
                  <div className="space-y-2 rounded-lg border border-[#E5E5E5] bg-[#F4F4F4] p-5">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
                      Virtual Payment Address (UPI ID)
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="username@bank"
                      className="w-full rounded-md border border-[#E5E5E5] bg-white px-3 py-2 text-xs text-[#0B0B0C] outline-none"
                    />
                    <p className="text-[11px] text-[#737373]">
                      A simulated prompt will verify this authorization instantly.
                    </p>
                  </div>
                )}

                {/* Cash on Delivery Note */}
                {paymentMethod === 'cod' && (
                  <div className="rounded-lg border border-[#E5E5E5] bg-[#F4F4F4] p-5 text-xs text-[#737373] space-y-1">
                    <p className="font-bold text-[#0B0B0C]">Pay upon arrival</p>
                    <p>Cash and digital contactless options accepted at your doorstep upon verification.</p>
                  </div>
                )}

                <div className="border-t border-[#E5E5E5] pt-4 flex justify-between">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#737373] hover:text-[#0B0B0C]"
                  >
                    <FiArrowLeft className="h-4 w-4" /> Back to Summary
                  </button>

                  <button
                    onClick={handlePlaceOrder}
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B0B0C] px-8 py-3.5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#171717] disabled:opacity-50"
                  >
                    {isSubmitting ? 'Authorizing Payment...' : `Complete Order • ₹${grandTotal.toLocaleString()}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Order Summary Column (4 cols) */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-xs space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0B0B0C] border-b border-[#E5E5E5] pb-3">
                Order Breakdown
              </h3>

              <div className="space-y-2.5 text-xs text-[#242424]">
                <div className="flex justify-between">
                  <span>Items ({cartItems.length})</span>
                  <span className="font-bold">₹{subtotal.toLocaleString()}</span>
                </div>

                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span>{shippingFee === 0 ? <strong className="text-emerald-700">Free</strong> : `₹${shippingFee}`}</span>
                </div>

                <div className="flex justify-between">
                  <span>Estimated Tax (5%)</span>
                  <span>₹{tax.toLocaleString()}</span>
                </div>

                <div className="border-t border-[#E5E5E5] pt-3 flex justify-between text-base font-black text-[#0B0B0C]">
                  <span>Total Amount</span>
                  <span>₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="pt-2 text-[11px] text-[#737373] space-y-1">
                <p>• Complimentary return within 30 days</p>
                <p>• Encrypted 256-bit bank SSL checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
