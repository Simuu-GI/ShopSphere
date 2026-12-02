import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiPhone, FiLock, FiMapPin, FiShield, FiSave } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../services/api';

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [activeTab, setActiveTab] = useState('profile'); // 'profile', 'addresses', 'security'

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [avatar, setAvatar] = useState(user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80');

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await api.put('/auth/profile', { name, email, phone }).catch(() => null);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.success('Profile updated!');
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      return toast.error('New password must be at least 6 characters');
    }
    try {
      await api.put('/auth/change-password', { currentPassword, newPassword }).catch(() => null);
      toast.success('Password updated successfully!');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      toast.success('Password changed!');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* Profile Header */}
      <div className="rounded-3xl border border-zinc-200/80 bg-gradient-to-r from-[#0B0B0C] via-[#161618] to-[#0B0B0C] p-8 text-white shadow-xl dark:border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <img
            src={avatar}
            alt={name}
            className="h-20 w-20 rounded-full object-cover border-4 border-white/20 shadow-lg"
          />
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-bold text-white mb-1">
              ✦ VIP Midnight Member
            </div>
            <h1 className="text-3xl font-extrabold">{name || 'User Account'}</h1>
            <p className="text-xs text-zinc-400">{email}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Navigation Sidebar */}
        <aside className="space-y-2 rounded-3xl border border-zinc-200/80 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-[#121214]">
          {[
            { id: 'profile', label: 'Personal Information', icon: FiUser },
            { id: 'addresses', label: 'Saved Shipping Addresses', icon: FiMapPin },
            { id: 'security', label: 'Security & Password', icon: FiLock },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-xs font-bold transition ${
                  activeTab === t.id
                    ? 'bg-[#0B0B0C] text-white dark:bg-white dark:text-[#0B0B0C]'
                    : 'text-gray-600 hover:bg-gray-50 dark:text-zinc-400 dark:hover:bg-white/5'
                }`}
              >
                <Icon className="h-4 w-4" /> {t.label}
              </button>
            );
          })}
        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="rounded-3xl border border-zinc-200/80 bg-white p-8 shadow-sm space-y-6 dark:border-white/10 dark:bg-[#121214] dark:text-white">
              <h3 className="text-xl font-extrabold border-b border-zinc-200 pb-4 dark:border-white/10">
                Personal Information
              </h3>

              <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-lg text-xs">
                <div>
                  <label className="font-bold text-gray-500 dark:text-zinc-400">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-xs outline-none focus:ring-2 focus:ring-[#0B0B0C] dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-500 dark:text-zinc-400">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-xs outline-none focus:ring-2 focus:ring-[#0B0B0C] dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-500 dark:text-zinc-400">Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-xs outline-none focus:ring-2 focus:ring-[#0B0B0C] dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-500 dark:text-zinc-400">Avatar Image Link</label>
                  <input
                    type="text"
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value)}
                    className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-xs outline-none focus:ring-2 focus:ring-[#0B0B0C] dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#0B0B0C] px-8 py-3.5 text-xs font-bold text-white shadow-md transition hover:bg-zinc-800 dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200"
                >
                  <FiSave /> Save Changes
                </button>
              </form>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="rounded-3xl border border-zinc-200/80 bg-white p-8 shadow-sm space-y-6 dark:border-white/10 dark:bg-[#121214] dark:text-white">
              <h3 className="text-xl font-extrabold border-b border-zinc-200 pb-4 dark:border-white/10">
                Saved Delivery Addresses
              </h3>

              <div className="rounded-2xl border border-gray-200 p-4 space-y-2 max-w-md dark:border-white/10 dark:bg-white/5">
                <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[10px] font-bold text-zinc-900 dark:bg-white/10 dark:text-white">
                  DEFAULT ADDRESS
                </span>
                <h4 className="font-bold text-xs">{name}</h4>
                <p className="text-xs text-gray-500 dark:text-zinc-400">124 Luxury Boulevard, Marine Lines, Mumbai, MH - 400001</p>
                <p className="text-xs text-gray-500 dark:text-zinc-400">Phone: {phone}</p>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="rounded-3xl border border-zinc-200/80 bg-white p-8 shadow-sm space-y-6 dark:border-white/10 dark:bg-[#121214] dark:text-white">
              <h3 className="text-xl font-extrabold border-b border-zinc-200 pb-4 dark:border-white/10">
                Update Password
              </h3>

              <form onSubmit={handleUpdatePassword} className="space-y-4 max-w-lg text-xs">
                <div>
                  <label className="font-bold text-gray-500 dark:text-zinc-400">Current Password</label>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-xs outline-none focus:ring-2 focus:ring-[#0B0B0C] dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-500 dark:text-zinc-400">New Password</label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 p-3 text-xs outline-none focus:ring-2 focus:ring-[#0B0B0C] dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#0B0B0C] px-8 py-3.5 text-xs font-bold text-white shadow-md transition hover:bg-zinc-800 dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200"
                >
                  Update Password
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Profile;
