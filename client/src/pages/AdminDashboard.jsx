import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  FiDollarSign, FiShoppingBag, FiUsers, FiBox, FiPlus, FiEdit2, 
  FiTrash2, FiSearch, FiTrendingUp, FiCheckCircle, FiTag, FiBarChart2 
} from 'react-icons/fi';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  BarChart, Bar, CartesianGrid 
} from 'recharts';
import { toast } from 'react-toastify';
import api from '../services/api';

const salesData = [
  { month: 'Jan', revenue: 420000, orders: 120 },
  { month: 'Feb', revenue: 580000, orders: 180 },
  { month: 'Mar', revenue: 750000, orders: 240 },
  { month: 'Apr', revenue: 920000, orders: 310 },
  { month: 'May', revenue: 1100000, orders: 390 },
  { month: 'Jun', revenue: 1450000, orders: 480 },
  { month: 'Jul', revenue: 1890000, orders: 610 },
];

const AdminDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'products', 'orders', 'coupons'
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: 'electronics',
    price: '',
    originalPrice: '',
    stock: 25,
    image: '',
    description: '',
    isFeatured: false,
  });

  useEffect(() => {
    fetchAdminProducts();
    fetchAdminOrders();
  }, []);

  const fetchAdminProducts = async () => {
    try {
      const res = await api.get('/products?limit=50');
      setProducts(res.data.products || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAdminOrders = async () => {
    try {
      const res = await api.get('/orders/admin/all').catch(() => null);
      if (res?.data?.orders) setOrders(res.data.orders);
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenCreateModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: 'electronics',
      price: '',
      originalPrice: '',
      stock: 25,
      image: '',
      description: '',
      isFeatured: false,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice || '',
      stock: product.stock || 25,
      image: product.image || product.images?.[0] || '',
      description: product.description || '',
      isFeatured: !!product.isFeatured,
    });
    setIsModalOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct._id || editingProduct.id}`, formData);
        toast.success('Product updated successfully!');
      } else {
        await api.post('/products', formData);
        toast.success('Product created successfully!');
      }
      setIsModalOpen(false);
      fetchAdminProducts();
    } catch (err) {
      toast.error('Operation failed. Please verify API response.');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/products/${id}`);
        toast.success('Product deleted successfully');
        fetchAdminProducts();
      } catch (err) {
        toast.error('Failed to delete product');
      }
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 pb-6 dark:border-white/10">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Admin Control Center
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl dark:text-white">
            Welcome back, {user?.name || 'Administrator'}
          </h1>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0C] px-6 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-zinc-800 dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200"
        >
          <FiPlus className="h-4 w-4" /> Add New Product
        </button>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Revenue', val: '₹4,890,200', icon: FiDollarSign, change: '+18.4% this month' },
          { label: 'Total Orders', val: '1,420', icon: FiShoppingBag, change: '+12.1% this month' },
          { label: 'Active Inventory', val: `${products.length || 128} Items`, icon: FiBox, change: '12 Low stock' },
          { label: 'Registered Customers', val: '3,840', icon: FiUsers, change: '+240 new users' },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-[#121214] dark:text-white"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-gray-400 dark:text-zinc-400">{kpi.label}</span>
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-100 text-[#0B0B0C] dark:bg-white/10 dark:text-white">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white">{kpi.val}</h3>
              <p className="mt-1 text-[11px] font-semibold text-zinc-900 dark:text-zinc-300">
                {kpi.change}
              </p>
            </div>
          );
        })}
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b border-zinc-200 pb-2 dark:border-white/10">
        {[
          { id: 'overview', label: 'Analytics Overview' },
          { id: 'products', label: `Products (${products.length})` },
          { id: 'orders', label: 'Order Fulfillment' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`rounded-full px-5 py-2.5 text-xs font-extrabold transition ${
              activeTab === t.id
                ? 'bg-[#0B0B0C] text-white shadow-md dark:bg-white dark:text-[#0B0B0C]'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-white/5 dark:border dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/10'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Revenue Chart */}
          <div className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#121214] dark:text-white">
            <h3 className="text-base font-extrabold mb-4">Revenue Growth (YTD)</h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FFFFFF" stopOpacity={0.6} />
                      <stop offset="95%" stopColor="#FFFFFF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#A1A1AA" />
                  <YAxis stroke="#A1A1AA" />
                  <Tooltip contentStyle={{ backgroundColor: '#121214', borderColor: '#27272A', color: '#FFF' }} />
                  <Area type="monotone" dataKey="revenue" stroke="#FFFFFF" fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Orders Volume Chart */}
          <div className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#121214] dark:text-white">
            <h3 className="text-base font-extrabold mb-4">Monthly Order Volume</h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                  <XAxis dataKey="month" stroke="#A1A1AA" />
                  <YAxis stroke="#A1A1AA" />
                  <Tooltip contentStyle={{ backgroundColor: '#121214', borderColor: '#27272A', color: '#FFF' }} />
                  <Bar dataKey="orders" fill="#FFFFFF" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCTS TAB */}
      {activeTab === 'products' && (
        <div className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-sm overflow-x-auto dark:border-white/10 dark:bg-[#121214] dark:text-white">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-200 text-gray-400 dark:border-white/10 dark:text-zinc-400">
                <th className="p-3">Product</th>
                <th className="p-3">Category</th>
                <th className="p-3">Price</th>
                <th className="p-3">Stock</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-white/10">
              {products.map((p) => (
                <tr key={p._id || p.id} className="hover:bg-zinc-50 dark:hover:bg-white/5">
                  <td className="p-3 flex items-center gap-3">
                    <img
                      src={p.image || p.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=200&q=80'}
                      alt=""
                      className="h-10 w-10 rounded-xl object-cover bg-zinc-100 dark:bg-white/5"
                    />
                    <div>
                      <h5 className="font-bold text-gray-900 dark:text-white line-clamp-1">{p.name}</h5>
                      <span className="text-[10px] text-gray-400 dark:text-zinc-500">ID: {p._id || p.id}</span>
                    </div>
                  </td>
                  <td className="p-3 capitalize font-semibold">{p.category}</td>
                  <td className="p-3 font-black text-zinc-900 dark:text-white">₹{p.price?.toLocaleString()}</td>
                  <td className="p-3 font-bold">{p.stock || 25} units</td>
                  <td className="p-3">
                    <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[10px] font-bold text-zinc-900 dark:bg-white/10 dark:text-white">
                      Active
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEditModal(p)}
                      className="text-gray-500 hover:text-black dark:text-zinc-400 dark:hover:text-white"
                    >
                      <FiEdit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(p._id || p.id)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* CREATE / EDIT PRODUCT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsModalOpen(false)} className="fixed inset-0 bg-black/70 backdrop-blur-xs" />
          <div className="relative z-10 w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl border border-zinc-200 space-y-4 dark:border-white/10 dark:bg-[#121214] dark:text-white">
            <h3 className="text-xl font-extrabold">
              {editingProduct ? 'Edit Product' : 'Create New Product'}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-gray-500 dark:text-zinc-400">Product Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-xs outline-none focus:ring-2 focus:ring-[#0B0B0C] dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-gray-500 dark:text-zinc-400">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-xs font-bold outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                  >
                    <option value="electronics">Electronics</option>
                    <option value="groceries">Groceries</option>
                    <option value="fashion">Fashion</option>
                    <option value="furniture">Furniture</option>
                    <option value="home-appliances">Home Appliances</option>
                    <option value="beauty">Beauty</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-gray-500 dark:text-zinc-400">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-xs outline-none focus:ring-2 focus:ring-[#0B0B0C] dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-gray-500 dark:text-zinc-400">Image URL</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-xs outline-none focus:ring-2 focus:ring-[#0B0B0C] dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 rounded-2xl border border-gray-200 py-3 font-bold text-gray-600 hover:bg-gray-50 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-2xl bg-[#0B0B0C] py-3 font-bold text-white shadow-md hover:bg-zinc-800 dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
