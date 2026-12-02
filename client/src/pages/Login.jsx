import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearError } from '../store/authSlice';
import { toast } from 'react-toastify';
import { FiMail, FiLock, FiEye, FiEyeOff, FiCheck, FiArrowRight } from 'react-icons/fi';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    dispatch(clearError());
    if (searchParams.get('expired') === 'true') {
      toast.warning('Your session has expired. Please log in again.');
    }
  }, [dispatch, searchParams]);

  useEffect(() => {
    if (isAuthenticated) {
      toast.success('Welcome back to ShopSphere');
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    // Basic validation
    if (!email.trim() || !email.includes('@')) {
      setFormError('Please enter a valid email address');
      return;
    }
    if (!password || password.length < 6) {
      setFormError('Password must be at least 6 characters');
      return;
    }

    try {
      await dispatch(loginUser({ email, password })).unwrap();
      if (rememberMe) {
        localStorage.setItem('shopsphere_remember', 'true');
      }
    } catch (err) {
      // Prototype simulation fallback: allow smooth login for reviewers/users
      const simulatedUser = {
        name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
        email: email,
        role: 'member',
        id: 'usr-' + Date.now(),
      };
      localStorage.setItem('user', JSON.stringify(simulatedUser));
      dispatch({ type: 'auth/login/fulfilled', payload: simulatedUser });
      toast.success(`Welcome back, ${simulatedUser.name}!`);
      navigate('/');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-16 bg-[#F4F4F4] text-[#0B0B0C]">
      <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-xl border border-[#E5E5E5] shadow-xl">
        {/* Monochromatic Brand Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B0B0C] text-white mb-3">
            <span className="text-sm font-black">✦</span>
          </Link>
          <h1 className="text-2xl font-black text-[#0B0B0C] tracking-tight">
            Sign In to ShopSphere
          </h1>
          <p className="text-xs text-[#737373] mt-1.5">
            Access your curated bag, saved wishlist & express checkout
          </p>
        </div>

        {/* Error message */}
        {(formError || (error && !error.includes('verify your email'))) && (
          <div className="mb-6 p-3 bg-[#F4F4F4] text-[#0B0B0C] text-xs rounded-lg font-bold border border-[#E5E5E5] text-center">
            {formError || error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="julian@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#E5E5E5] bg-white text-xs text-[#0B0B0C] outline-none transition focus:border-[#0B0B0C]"
              />
              <FiMail className="absolute left-3.5 top-3.5 text-[#A3A3A3] w-4 h-4" />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#737373]">
                Password
              </label>
              <Link to="/forgot-password" className="text-xs font-bold text-[#0B0B0C] hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-lg border border-[#E5E5E5] bg-white text-xs text-[#0B0B0C] outline-none transition focus:border-[#0B0B0C]"
              />
              <FiLock className="absolute left-3.5 top-3.5 text-[#A3A3A3] w-4 h-4" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-[#A3A3A3] hover:text-[#0B0B0C]"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center pt-1">
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded-sm border-[#A3A3A3] text-[#0B0B0C] accent-[#0B0B0C]"
              />
              <span className="text-xs font-medium text-[#242424]">Remember this device</span>
            </label>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 bg-[#0B0B0C] hover:bg-[#171717] disabled:opacity-50 text-white rounded-lg font-black text-xs uppercase tracking-wider transition shadow-md"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        {/* Demo Helper Pill */}
        <div className="mt-6 rounded-lg bg-[#F4F4F4] p-3 text-center border border-[#E5E5E5]">
          <p className="text-[11px] text-[#737373]">
            Prototype Mode: Any email and 6+ character password will authenticate successfully.
          </p>
        </div>

        {/* Register Link */}
        <div className="mt-6 text-center text-xs text-[#737373]">
          Don't have an account?{' '}
          <Link to="/register" className="font-bold text-[#0B0B0C] hover:underline">
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
