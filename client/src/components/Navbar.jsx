import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  FiSearch, FiHeart, FiShoppingBag, FiUser, 
  FiMenu, FiX, FiChevronDown, FiLogOut, FiArrowRight 
} from 'react-icons/fi';
import { logoutUser } from '../store/authSlice';
import { toast } from 'react-toastify';
import CartDrawer from './CartDrawer';
import SmartSearchModal from './SmartSearchModal';
import { categories } from '../data/products';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const { wishlist } = useSelector((state) => state.wishlist);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const userDropdownRef = useRef(null);
  const megaMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        setMegaMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    setMegaMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    dispatch(logoutUser()).then(() => {
      toast.success('Logged out successfully');
      navigate('/login');
    });
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);
  const wishlistCount = wishlist?.length || 0;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-[#E5E5E5] py-3'
            : 'bg-white border-b border-[#E5E5E5] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Left: ShopSphere Logo & Minimal Branding */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B0B0C] text-white shadow-xs transition-transform duration-300 group-hover:scale-105">
                <span className="text-sm font-black">✦</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight text-[#0B0B0C]">
                  ShopSphere
                </span>
                <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#737373]">
                  Monochrome
                </span>
              </div>
            </Link>

            {/* Center Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8 text-xs font-black uppercase tracking-wider text-[#242424]">
              <Link
                to="/"
                className={`transition-colors hover:text-[#0B0B0C] ${
                  location.pathname === '/' ? 'text-[#0B0B0C] underline underline-offset-8' : 'text-[#737373]'
                }`}
              >
                Home
              </Link>

              <Link
                to="/shop"
                className={`transition-colors hover:text-[#0B0B0C] ${
                  location.pathname === '/shop' ? 'text-[#0B0B0C] underline underline-offset-8' : 'text-[#737373]'
                }`}
              >
                Shop
              </Link>

              {/* Categories Mega Menu */}
              <div
                className="relative"
                ref={megaMenuRef}
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
              >
                <button
                  onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                  className="flex items-center gap-1.5 py-2 transition-colors hover:text-[#0B0B0C] text-[#737373]"
                >
                  <span>Categories</span>
                  <FiChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      megaMenuOpen ? 'rotate-180 text-[#0B0B0C]' : ''
                    }`}
                  />
                </button>

                {/* Mega Menu Dropdown */}
                {megaMenuOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-[720px] rounded-xl bg-white p-6 shadow-2xl border border-[#E5E5E5] z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3 mb-4">
                      <span className="text-[10px] font-mono tracking-widest text-[#A3A3A3] uppercase">
                        9 Curated Categories
                      </span>
                      <Link
                        to="/shop"
                        onClick={() => setMegaMenuOpen(false)}
                        className="text-[11px] font-black uppercase text-[#0B0B0C] hover:underline flex items-center gap-1"
                      >
                        All Items <FiArrowRight className="h-3 w-3" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/shop?category=${cat.slug}`}
                          onClick={() => setMegaMenuOpen(false)}
                          className="group/item flex items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-[#F4F4F4]"
                        >
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="h-10 w-10 rounded-md object-cover grayscale transition duration-300 group-hover/item:grayscale-0"
                          />
                          <div>
                            <p className="text-xs font-bold text-[#0B0B0C] group-hover/item:text-[#171717]">
                              {cat.name}
                            </p>
                            <p className="text-[10px] text-[#A3A3A3] line-clamp-1">
                              {cat.count}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link
                to="/shop?sort=popularity"
                className="transition-colors hover:text-[#0B0B0C] text-[#737373]"
              >
                Trending
              </Link>

              <Link
                to="/about"
                className={`transition-colors hover:text-[#0B0B0C] ${
                  location.pathname === '/about' ? 'text-[#0B0B0C] underline underline-offset-8' : 'text-[#737373]'
                }`}
              >
                About Us
              </Link>
            </nav>

            {/* Right Icons & User Session */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Search Icon */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#0B0B0C] transition hover:bg-[#F4F4F4]"
                title="Search Products"
              >
                <FiSearch className="h-4 w-4" />
              </button>

              {/* Wishlist Icon */}
              <Link
                to="/wishlist"
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#0B0B0C] transition hover:bg-[#F4F4F4]"
                title="Wishlist"
              >
                <FiHeart className="h-4 w-4" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#0B0B0C] text-[9px] font-black text-white">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Shopping Bag / Cart Icon */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#0B0B0C] transition hover:bg-[#F4F4F4]"
                title="Shopping Bag"
              >
                <FiShoppingBag className="h-4 w-4" />
                {totalCartCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#0B0B0C] text-[9px] font-black text-white">
                    {totalCartCount}
                  </span>
                )}
              </button>

              {/* User Authentication / Profile */}
              {isAuthenticated ? (
                <div className="relative" ref={userDropdownRef}>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B0B0C] text-white font-bold text-xs shadow-xs transition hover:bg-[#171717]"
                  >
                    {user?.name ? user.name[0].toUpperCase() : <FiUser className="h-4 w-4" />}
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 top-full mt-2 w-52 rounded-xl bg-white p-2 shadow-xl border border-[#E5E5E5] z-50">
                      <div className="px-3 py-2 border-b border-[#E5E5E5] mb-1">
                        <p className="text-xs font-bold text-[#0B0B0C] truncate">{user?.name || 'Member'}</p>
                        <p className="text-[10px] text-[#A3A3A3] truncate">{user?.email}</p>
                      </div>

                      <Link
                        to="/profile"
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#242424] hover:bg-[#F4F4F4]"
                      >
                        <FiUser className="h-3.5 w-3.5" /> Profile Settings
                      </Link>

                      <Link
                        to="/orders"
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#242424] hover:bg-[#F4F4F4]"
                      >
                        <FiShoppingBag className="h-3.5 w-3.5" /> Order History
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                      >
                        <FiLogOut className="h-3.5 w-3.5" /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="rounded-full bg-[#0B0B0C] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-xs transition hover:bg-[#171717] active:scale-95"
                >
                  Sign In
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex h-10 w-10 items-center justify-center rounded-full lg:hidden text-[#0B0B0C] transition hover:bg-[#F4F4F4]"
              >
                {mobileMenuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5 text-[#0B0B0C]" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E5E5E5] bg-white px-4 py-6 space-y-4">
            <nav className="flex flex-col space-y-3 text-sm font-bold text-[#0B0B0C]">
              <Link to="/" className="py-2 border-b border-[#F4F4F4]">
                Home
              </Link>
              <Link to="/shop" className="py-2 border-b border-[#F4F4F4]">
                Shop Catalog
              </Link>
              <div className="py-2 space-y-2 border-b border-[#F4F4F4]">
                <p className="text-xs font-mono text-[#A3A3A3] uppercase tracking-wider">Categories</p>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {categories.map((c) => (
                    <Link
                      key={c.id}
                      to={`/shop?category=${c.slug}`}
                      className="text-xs font-medium text-[#242424] hover:underline"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>
              <Link to="/shop?sort=popularity" className="py-2 border-b border-[#F4F4F4]">
                Trending
              </Link>
              <Link to="/about" className="py-2 border-b border-[#F4F4F4]">
                About Us
              </Link>
              <Link to="/wishlist" className="py-2 border-b border-[#F4F4F4] flex items-center justify-between">
                <span>Wishlist</span>
                <span className="font-mono text-xs">{wishlistCount}</span>
              </Link>
              {isAuthenticated ? (
                <div className="pt-2 flex flex-col gap-2">
                  <Link to="/profile" className="py-2 text-xs font-medium">My Account</Link>
                  <Link to="/orders" className="py-2 text-xs font-medium">My Orders</Link>
                  <button onClick={handleLogout} className="py-2 text-left text-xs font-bold text-red-600">
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="pt-2">
                  <Link
                    to="/login"
                    className="block w-full text-center rounded-full bg-[#0B0B0C] py-3 text-xs font-black uppercase text-white"
                  >
                    Sign In / Register
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Slide-over Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Smart Search Modal with Live Suggestions */}
      <SmartSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Navbar;
