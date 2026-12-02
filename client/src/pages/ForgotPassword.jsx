import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiHelpCircle } from 'react-icons/fi';
import api from '../services/api';
import { toast } from 'react-toastify';
import GlassCard from '../components/GlassCard';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const response = await api.post('/auth/forgot-password', { email });
      toast.success(response.data.message || 'Password reset link sent to your email.');
      setSent(true);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to request password reset link');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-zinc-50 dark:bg-[#0B0B0C]">
      <GlassCard className="w-full max-w-md p-8 bg-white/90 shadow-2xl relative overflow-hidden rounded-3xl border border-zinc-200/80 dark:border-white/10 dark:bg-[#121214]">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-zinc-100 text-zinc-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-zinc-200 dark:border-white/10 dark:bg-white/10 dark:text-white">
            <FiHelpCircle className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Reset Password</h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">
            {sent ? 'Instructions sent!' : 'Enter your registered email to receive reset link'}
          </p>
        </div>

        {sent ? (
          <div className="text-center space-y-6">
            <div className="p-4 bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs rounded-2xl leading-relaxed dark:bg-white/5 dark:border-white/10 dark:text-zinc-300">
              We have dispatched a secure link to reset your password. If it doesn't appear in 5 minutes, check your spam folder.
            </div>
            <Link
              to="/login"
              className="inline-block w-full py-3 bg-[#0B0B0C] hover:bg-zinc-800 text-white rounded-2xl font-bold text-xs shadow-md dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200"
            >
              Back to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-xs text-gray-900 outline-none focus:ring-2 focus:ring-[#0B0B0C] dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
                <FiMail className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3.5 bg-[#0B0B0C] hover:bg-zinc-800 disabled:opacity-50 text-white rounded-2xl font-bold text-xs shadow-lg dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200"
            >
              {loading ? 'Sending Link...' : 'Send Reset Link'}
            </button>

            <div className="text-center text-xs text-gray-500 dark:text-zinc-400 mt-2">
              <Link to="/login" className="font-bold text-[#0B0B0C] hover:underline dark:text-white">
                Back to Sign In
              </Link>
            </div>
          </form>
        )}
      </GlassCard>
    </div>
  );
};

export default ForgotPassword;
