import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { verifyOtp, clearError } from '../store/authSlice';
import { toast } from 'react-toastify';
import { FiCheckCircle, FiMail } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';

const VerifyEmail = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, error, verificationEmail, isAuthenticated } = useSelector((state) => state.auth);

  const [email, setEmail] = useState(verificationEmail || '');
  const [otp, setOtp] = useState('');

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !otp) return;

    dispatch(verifyOtp({ email, otp }))
      .unwrap()
      .then(() => {
        toast.success('Email verified successfully! Welcome to ShopSphere.');
        navigate('/');
      })
      .catch((err) => {
        toast.error(err || 'Verification failed. Please check the code.');
      });
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-zinc-50 dark:bg-[#0B0B0C]">
      <GlassCard className="w-full max-w-md p-8 bg-white/90 shadow-2xl relative overflow-hidden rounded-3xl border border-zinc-200/80 dark:border-white/10 dark:bg-[#121214]">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-zinc-100 text-zinc-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-zinc-200 dark:border-white/10 dark:bg-white/10 dark:text-white">
            <FiCheckCircle className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Verify Your Account</h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Enter the OTP code sent to your email</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 text-red-600 text-xs rounded-2xl font-semibold text-center border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                disabled={!!verificationEmail}
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-xs text-gray-900 outline-none focus:ring-2 focus:ring-[#0B0B0C] dark:border-white/10 dark:bg-white/5 dark:text-white disabled:opacity-75"
              />
              <FiMail className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">6-Digit Verification Code</label>
            <input
              type="text"
              required
              maxLength={6}
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full py-3.5 rounded-2xl border border-gray-200 bg-gray-50 text-xs text-gray-900 outline-none focus:ring-2 focus:ring-[#0B0B0C] text-center text-xl font-mono font-bold tracking-widest dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 bg-[#0B0B0C] hover:bg-zinc-800 disabled:opacity-50 text-white rounded-2xl font-bold text-xs shadow-lg dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200"
          >
            {loading ? 'Verifying Code...' : 'Verify & Continue'}
          </button>
        </form>
      </GlassCard>
    </div>
  );
};

export default VerifyEmail;
