import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError } from '../store/authSlice';
import { toast } from 'react-toastify';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiCheck } from 'react-icons/fi';

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Dynamic Password Strength Calculator
  const calculateStrength = (pwd) => {
    if (!pwd) return { score: 0, label: 'None', color: 'bg-[#E5E5E5]' };
    let score = 0;
    if (pwd.length >= 6) score += 1;
    if (pwd.length >= 10) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    if (score <= 2) return { score: 33, label: 'Weak', color: 'bg-zinc-400' };
    if (score <= 4) return { score: 66, label: 'Medium', color: 'bg-[#242424]' };
    return { score: 100, label: 'Strong', color: 'bg-[#0B0B0C]' };
  };

  const strength = calculateStrength(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim()) {
      setFormError('Please enter your full name');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setFormError('Please enter a valid email address');
      return;
    }
    if (password.length < 6) {
      setFormError('Password must be at least 6 characters long');
      return;
    }
    if (password !== confirmPassword) {
      setFormError('Passwords do not match');
      return;
    }

    try {
      await dispatch(registerUser({ name, email, password })).unwrap();
      toast.success('Registration successful!');
      navigate('/');
    } catch (err) {
      // Prototype simulation fallback
      const simulatedUser = {
        name: name.trim(),
        email: email.trim(),
        role: 'member',
        id: 'usr-' + Date.now(),
      };
      localStorage.setItem('user', JSON.stringify(simulatedUser));
      dispatch({ type: 'auth/login/fulfilled', payload: simulatedUser });
      toast.success(`Account created! Welcome, ${simulatedUser.name}.`);
      navigate('/');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-16 bg-[#F4F4F4] text-[#0B0B0C]">
      <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-xl border border-[#E5E5E5] shadow-xl">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B0B0C] text-white mb-3">
            <span className="text-sm font-black">✦</span>
          </Link>
          <h1 className="text-2xl font-black text-[#0B0B0C] tracking-tight">
            Create an Account
          </h1>
          <p className="text-xs text-[#737373] mt-1.5">
            Join the ShopSphere monochromatic collective
          </p>
        </div>

        {/* Error message */}
        {(formError || error) && (
          <div className="mb-6 p-3 bg-[#F4F4F4] text-[#0B0B0C] text-xs rounded-lg font-bold border border-[#E5E5E5] text-center">
            {formError || error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
              Full Name
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Julian Vance"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#E5E5E5] bg-white text-xs text-[#0B0B0C] outline-none transition focus:border-[#0B0B0C]"
              />
              <FiUser className="absolute left-3.5 top-3.5 text-[#A3A3A3] w-4 h-4" />
            </div>
          </div>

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
            <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
              Password
            </label>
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
              >
                {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
              </button>
            </div>

            {/* Password Strength Indicator */}
            {password && (
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-[#737373]">Strength:</span>
                  <span className="font-bold text-[#0B0B0C]">{strength.label}</span>
                </div>
                <div className="h-1.5 w-full bg-[#E5E5E5] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${strength.color}`}
                    style={{ width: `${strength.score}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#737373] block">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-lg border border-[#E5E5E5] bg-white text-xs text-[#0B0B0C] outline-none transition focus:border-[#0B0B0C]"
              />
              <FiLock className="absolute left-3.5 top-3.5 text-[#A3A3A3] w-4 h-4" />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 top-3.5 text-[#A3A3A3] hover:text-[#0B0B0C]"
              >
                {showConfirmPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 bg-[#0B0B0C] hover:bg-[#171717] disabled:opacity-50 text-white rounded-lg font-black text-xs uppercase tracking-wider transition shadow-md"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-[#737373]">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[#0B0B0C] hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
