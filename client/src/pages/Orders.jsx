import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { FiShoppingBag, FiTruck, FiCheckCircle, FiPrinter, FiX, FiArrowRight } from 'react-icons/fi';
import api from '../services/api';

const mockOrdersList = [
  {
    _id: 'ORD-984210',
    createdAt: '2026-07-20T14:32:00.000Z',
    status: 'Shipped',
    totalPrice: 24998,
    shippingAddress: { street: '124 Luxury Boulevard', city: 'Mumbai', state: 'Maharashtra', zipCode: '400001' },
    orderItems: [
      { name: 'Spatial Studio Headphones', price: 18999, quantity: 1, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80' },
      { name: 'Botanical Organic Facial Serum', price: 5999, quantity: 1, image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=300&q=80' },
    ],
  },
  {
    _id: 'ORD-871402',
    createdAt: '2026-07-10T10:15:00.000Z',
    status: 'Delivered',
    totalPrice: 14500,
    shippingAddress: { street: '42 Marine Drive', city: 'Mumbai', state: 'Maharashtra', zipCode: '400020' },
    orderItems: [
      { name: 'Nordic Minimalist Armchair', price: 14500, quantity: 1, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=300&q=80' },
    ],
  },
];

const Orders = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [invoiceOrder, setInvoiceOrder] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) return navigate('/login');
    fetchOrders();
  }, [isAuthenticated]);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders/myorders').catch(() => null);
      if (res?.data?.orders?.length > 0) {
        setOrders(res.data.orders);
      } else {
        setOrders(mockOrdersList);
      }
    } catch (err) {
      setOrders(mockOrdersList);
    } finally {
      setLoading(false);
    }
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs font-extrabold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          Account Order History
        </span>
        <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl dark:text-white">
          My Purchases & Tracking
        </h1>
      </div>

      {loading ? (
        <div className="skeleton-shimmer h-40 rounded-3xl" />
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-200 bg-white py-16 text-center shadow-xs dark:border-white/10 dark:bg-[#121214]">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100 text-[#0B0B0C] dark:bg-white/10 dark:text-white">
            <FiShoppingBag className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">No orders placed yet</h3>
          <p className="mt-1 text-xs text-gray-500 dark:text-zinc-400 max-w-xs">
            Start exploring our catalog to make your first purchase.
          </p>
          <Link
            to="/shop"
            className="mt-4 rounded-full bg-[#0B0B0C] px-6 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-zinc-800 dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-sm space-y-6 dark:border-white/10 dark:bg-[#121214] dark:text-white"
            >
              {/* Top Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-white/10">
                <div>
                  <span className="text-xs text-gray-400 dark:text-zinc-400">Order ID</span>
                  <h3 className="text-base font-extrabold text-gray-900 dark:text-white">#{order._id}</h3>
                  <p className="text-[11px] text-gray-500 dark:text-zinc-400">
                    Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-extrabold text-zinc-900 dark:bg-white/10 dark:text-white">
                    STATUS: {order.status || 'Processing'}
                  </span>
                  <button
                    onClick={() => setInvoiceOrder(order)}
                    className="flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 dark:border-white/15 dark:text-zinc-300 dark:hover:bg-white/10"
                  >
                    <FiPrinter /> Invoice
                  </button>
                </div>
              </div>

              {/* Status Timeline */}
              <div className="flex justify-between items-center max-w-xl mx-auto py-2">
                {[
                  { step: 'Placed', active: true },
                  { step: 'Processing', active: true },
                  { step: 'Shipped', active: order.status === 'Shipped' || order.status === 'Delivered' },
                  { step: 'Delivered', active: order.status === 'Delivered' },
                ].map((st, i) => (
                  <div key={st.step} className="flex flex-col items-center gap-1">
                    <div
                      className={`h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        st.active ? 'bg-[#0B0B0C] text-white dark:bg-white dark:text-[#0B0B0C]' : 'bg-zinc-100 text-gray-400 dark:bg-white/10 dark:text-zinc-500'
                      }`}
                    >
                      {i + 1}
                    </div>
                    <span className="text-[10px] font-bold text-gray-500 dark:text-zinc-400">{st.step}</span>
                  </div>
                ))}
              </div>

              {/* Items Table */}
              <div className="space-y-3">
                {order.orderItems?.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-4 text-xs">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="h-12 w-12 rounded-xl object-cover bg-zinc-100 dark:bg-white/5" />
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">{item.name}</h4>
                        <span className="text-gray-400 dark:text-zinc-400">Qty: {item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-black text-zinc-900 dark:text-white">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center border-t border-zinc-200 pt-4 text-xs dark:border-white/10">
                <span className="text-gray-500 dark:text-zinc-400">Total Price (Incl. Tax & Shipping)</span>
                <span className="text-lg font-black text-zinc-900 dark:text-white">
                  ₹{order.totalPrice?.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Invoice Modal */}
      {invoiceOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setInvoiceOrder(null)} className="fixed inset-0 bg-black/70 backdrop-blur-xs" />
          <div className="relative z-10 w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl border border-zinc-200 space-y-6 dark:border-white/10 dark:bg-[#121214] dark:text-white print:p-0">
            <div className="flex justify-between items-start border-b border-zinc-200 pb-4 dark:border-white/10">
              <div>
                <h2 className="text-2xl font-black text-[#0B0B0C] dark:text-white">ShopSphere Invoice</h2>
                <p className="text-xs text-gray-400 dark:text-zinc-400">Official Purchase Receipt</p>
              </div>
              <button
                onClick={() => setInvoiceOrder(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 dark:bg-white/10 dark:text-white print:hidden"
              >
                <FiX />
              </button>
            </div>

            <div className="text-xs space-y-2">
              <p><strong>Order Number:</strong> #{invoiceOrder._id}</p>
              <p><strong>Date:</strong> {new Date(invoiceOrder.createdAt).toLocaleDateString()}</p>
              <p><strong>Billed To:</strong> {user?.name || 'Valued VIP Customer'}</p>
            </div>

            <table className="w-full text-left text-xs border-y border-zinc-200 py-4 dark:border-white/10">
              <thead>
                <tr className="text-gray-400 dark:text-zinc-400">
                  <th className="py-2">Item</th>
                  <th className="py-2">Qty</th>
                  <th className="py-2 text-right">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-white/10">
                {invoiceOrder.orderItems?.map((it, idx) => (
                  <tr key={idx}>
                    <td className="py-2 font-bold">{it.name}</td>
                    <td className="py-2">{it.quantity}</td>
                    <td className="py-2 text-right">₹{(it.price * it.quantity).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-between items-center text-sm font-extrabold">
              <span>Total Paid:</span>
              <span className="text-zinc-900 font-black dark:text-white">₹{invoiceOrder.totalPrice?.toLocaleString()}</span>
            </div>

            <div className="flex justify-end gap-3 print:hidden">
              <button
                onClick={handlePrintInvoice}
                className="flex items-center gap-2 rounded-full bg-[#0B0B0C] px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-zinc-800 dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200"
              >
                <FiPrinter /> Print Receipt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
