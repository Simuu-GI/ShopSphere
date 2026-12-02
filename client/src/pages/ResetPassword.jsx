import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import api from '../services/api';
import { toast } from 'react-toastify';
import GlassCard from '../components/GlassCard';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password) return;
    if (password !== confirmPassword) {
      return toast.error('Passwords do not match');
    }

    setLoading(true);
    try {
      const response = await api.post(`/auth/reset-password/${token}`, { password });
      toast.success(response.data.message || 'Password reset successfully!');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Password reset failed. Invalid or expired token.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-zinc-50 dark:bg-[#0B0B0C]">
      <GlassCard className="w-full max-w-md p-8 bg-white/90 shadow-2xl relative overflow-hidden rounded-3xl border border-zinc-200/80 dark:border-white/10 dark:bg-[#121214]">
        <div className="text-center mb-8">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B0B0C] text-white dark:bg-white dark:text-[#0B0B0C]">
            ✦
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Set New Password</h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Enter your new secure password below</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">New Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-xs text-gray-900 outline-none focus:ring-2 focus:ring-[#0B0B0C] dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
              <FiLock className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 dark:text-zinc-400 dark:hover:text-white"
              >
                {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">Confirm New Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-xs text-gray-900 outline-none focus:ring-2 focus:ring-[#0B0B0C] dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
              <FiLock className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 bg-[#0B0B0C] hover:bg-zinc-800 disabled:opacity-50 text-white rounded-2xl font-bold text-xs shadow-lg dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200"
          >
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </GlassCard>
    </div>
  );
};

export default ResetPassword;
