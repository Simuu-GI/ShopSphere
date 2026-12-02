import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductDetails } from '../store/productSlice';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist } from '../store/wishlistSlice';
import { 
  FiHeart, FiShoppingBag, FiStar, FiShare2, FiTruck, FiShield, 
  FiRefreshCw, FiCheckCircle, FiChevronRight, FiMapPin, FiCheck 
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { DetailSkeleton } from '../components/LoadingSkeleton';
import { getCategoryName, getCategorySlug, getProductImages, getProductSpecs } from '../utils/productUtils';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { currentProduct, relatedProducts, detailLoading } = useSelector((state) => state.products);
  const { wishlist } = useSelector((state) => state.wishlist);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Review states (simulated + local persistence)
  const [reviews, setReviews] = useState([
    {
      id: 'rev-1',
      author: 'Marcus Vance',
      rating: 5,
      date: '2 days ago',
      title: 'Architectural perfection and craftsmanship',
      content: 'The texture and finish are extraordinary. Fits seamlessly into my minimalist studio aesthetic.'
    },
    {
      id: 'rev-2',
      author: 'Claire Delacroix',
      rating: 5,
      date: '1 week ago',
      title: 'Uncompromising quality',
      content: 'Shipped within 24 hours in flawless monochrome packaging. Exceeded my high expectations.'
    }
  ]);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewContent, setNewReviewContent] = useState('');

  useEffect(() => {
    dispatch(fetchProductDetails(id));
    setQuantity(1);
    setActiveImageIdx(0);
    setPincodeStatus(null);
  }, [dispatch, id]);

  useEffect(() => {
    if (currentProduct) {
      if (currentProduct.variants?.length > 0) {
        setSelectedVariant(currentProduct.variants[0]);
      }
      if (currentProduct.colors?.length > 0) {
        setSelectedColor(currentProduct.colors[0]);
      }
    }
  }, [currentProduct]);

  if (detailLoading || !currentProduct) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <DetailSkeleton />
      </div>
    );
  }

  const productId = currentProduct._id || currentProduct.id || id;
  const isWishlisted = wishlist?.some((item) => (typeof item === 'string' ? item : (item?._id || item?.id)) === productId);
  const images = getProductImages(currentProduct);
  const categoryName = getCategoryName(currentProduct);
  const categorySlug = getCategorySlug(currentProduct);
  const specifications = getProductSpecs(currentProduct);

  const handleAddToCart = () => {
    dispatch(addToCart({ productId, quantity })).then(() => {
      toast.success(`${currentProduct.name} added to cart`);
    });
  };

  const handleBuyNow = () => {
    dispatch(addToCart({ productId, quantity })).then(() => {
      navigate('/checkout');
    });
  };

  const handleWishlistToggle = () => {
    dispatch(toggleWishlist(productId)).then(() => {
      toast.success(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist');
    });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Product link copied to clipboard');
  };

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    if (!pincode || pincode.trim().length < 5) {
      toast.error('Please enter a valid 6-digit postal code');
      return;
    }
    setPincodeStatus({
      available: true,
      message: 'Delivery available in 48 hours. Free express shipping with white-glove packaging.'
    });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewContent.trim()) {
      toast.error('Please fill out your name and review message');
      return;
    }
    const created = {
      id: `rev-${Date.now()}`,
      author: newReviewAuthor.trim(),
      rating: newReviewRating,
      date: 'Just now',
      title: 'Customer Experience',
      content: newReviewContent.trim()
    };
    setReviews([created, ...reviews]);
    setNewReviewAuthor('');
    setNewReviewContent('');
    toast.success('Thank you! Your review has been published.');
  };

  return (
    <div className="bg-white text-[#0B0B0C] min-h-screen pb-24">
      {/* Breadcrumbs */}
      <div className="border-b border-[#E5E5E5] bg-[#F4F4F4]">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-[#737373]">
            <Link to="/" className="hover:text-[#0B0B0C]">Home</Link>
            <FiChevronRight className="h-3 w-3" />
            <Link to="/shop" className="hover:text-[#0B0B0C]">Shop</Link>
            <FiChevronRight className="h-3 w-3" />
            <Link to={`/shop?category=${categorySlug}`} className="hover:text-[#0B0B0C] capitalize">
              {categoryName}
            </Link>
            <FiChevronRight className="h-3 w-3" />
            <span className="font-bold text-[#0B0B0C] truncate max-w-[200px] sm:max-w-xs">
              {currentProduct.name}
            </span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        {/* Main Product Showcase Section (Gallery + Details) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Image Gallery (7 cols) */}
          <div className="space-y-4 lg:col-span-7">
            {/* Primary Main Image Frame */}
            <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F4F4F4]">
              <img
                src={images[activeImageIdx]}
                alt={currentProduct.name}
                className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
              {currentProduct.discount > 0 && (
                <div className="absolute top-4 left-4 rounded-full bg-[#0B0B0C] px-3.5 py-1 text-xs font-black uppercase text-white tracking-wider">
                  -{currentProduct.discount}% Off
                </div>
              )}
            </div>

            {/* Thumbnail Selectors */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      activeImageIdx === idx
                        ? 'border-[#0B0B0C] ring-2 ring-[#0B0B0C]/20'
                        : 'border-[#E5E5E5] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Information, Pricing, Variants, and Action CTAs (5 cols) */}
          <div className="space-y-6 lg:col-span-5">
            {/* Brand, Wishlist & Share Bar */}
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#737373]">
                {currentProduct.brand || 'ShopSphere Studio'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E5] text-[#242424] hover:bg-[#F4F4F4]"
                  title="Share product link"
                >
                  <FiShare2 className="h-4 w-4" />
                </button>
                <button
                  onClick={handleWishlistToggle}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E5] transition ${
                    isWishlisted ? 'text-red-600 bg-red-50 border-red-200' : 'text-[#242424] hover:bg-[#F4F4F4]'
                  }`}
                  title="Save to wishlist"
                >
                  <FiHeart className={`h-4 w-4 ${isWishlisted ? 'fill-red-600' : ''}`} />
                </button>
              </div>
            </div>

            {/* Product Title */}
            <h1 className="text-2xl sm:text-3xl font-black text-[#0B0B0C] tracking-tight leading-snug">
              {currentProduct.name}
            </h1>

            {/* Ratings & Reviews */}
            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1 font-bold text-[#0B0B0C]">
                <FiStar className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span>{currentProduct.rating || 4.9}</span>
              </div>
              <span className="text-[#A3A3A3]">•</span>
              <span className="text-[#737373] underline cursor-pointer" onClick={() => {
                document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                {reviews.length} Customer Reviews
              </span>
              <span className="text-[#A3A3A3]">•</span>
              <span className="text-emerald-700 font-bold flex items-center gap-1">
                <FiCheck className="h-3.5 w-3.5" /> In Stock & Ready to Dispatch
              </span>
            </div>

            {/* Price Breakdown */}
            <div className="flex items-baseline gap-3 border-y border-[#E5E5E5] py-4">
              <span className="text-3xl font-black text-[#0B0B0C]">
                ₹{currentProduct.price?.toLocaleString()}
              </span>
              {currentProduct.originalPrice && currentProduct.originalPrice > currentProduct.price && (
                <span className="text-base text-[#A3A3A3] line-through">
                  ₹{currentProduct.originalPrice?.toLocaleString()}
                </span>
              )}
              {currentProduct.discount > 0 && (
                <span className="rounded-full bg-[#0B0B0C] px-2.5 py-0.5 text-[11px] font-bold text-white">
                  Save {currentProduct.discount}%
                </span>
              )}
            </div>

            {/* Product Description */}
            <p className="text-xs sm:text-sm text-[#737373] leading-relaxed">
              {currentProduct.description}
            </p>

            {/* Variant Selectors: Size / Spec */}
            {currentProduct.variants?.length > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-[#0B0B0C]">
                  <span>Select Variant / Size</span>
                  <span className="font-mono text-[#737373]">{selectedVariant}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentProduct.variants.map((v) => (
                    <button
                      key={v}
                      onClick={() => setSelectedVariant(v)}
                      className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                        selectedVariant === v
                          ? 'bg-[#0B0B0C] text-white'
                          : 'border border-[#E5E5E5] text-[#242424] hover:bg-[#F4F4F4]'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Variant Selectors */}
            {currentProduct.colors?.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#0B0B0C] block">Finish / Palette</span>
                <div className="flex gap-2">
                  {currentProduct.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`h-7 w-7 rounded-full border-2 transition ${
                        selectedColor === c ? 'border-[#0B0B0C] ring-2 ring-[#0B0B0C]/20' : 'border-[#E5E5E5]'
                      }`}
                      style={{ backgroundColor: c }}
                      title={c}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector + Add to Cart + Buy Now Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                {/* Quantity */}
                <div className="flex items-center rounded-lg border border-[#E5E5E5] bg-[#F4F4F4] p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-10 w-10 font-bold text-[#0B0B0C] hover:bg-white rounded-md transition"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-xs font-black text-[#0B0B0C]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-10 w-10 font-bold text-[#0B0B0C] hover:bg-white rounded-md transition"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart: Black button with white text */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-[#0B0B0C] px-6 py-3.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#171717] active:scale-95"
                >
                  <FiShoppingBag className="h-4 w-4" /> Add to Cart
                </button>
              </div>

              {/* Buy Now: White button with black text */}
              <button
                onClick={handleBuyNow}
                className="w-full rounded-lg border-2 border-[#0B0B0C] bg-white py-3.5 text-xs font-black uppercase tracking-wider text-[#0B0B0C] transition hover:bg-[#F4F4F4] active:scale-95"
              >
                Buy Now
              </button>
            </div>

            {/* Delivery Availability Checker (Pincode Check) */}
            <div className="rounded-xl border border-[#E5E5E5] bg-[#F4F4F4] p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0B0B0C]">
                <FiMapPin className="h-4 w-4" /> Check Delivery Availability
              </div>
              <form onSubmit={handlePincodeCheck} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter 6-digit postal code..."
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  maxLength={6}
                  className="flex-1 rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-xs outline-none focus:border-[#0B0B0C]"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#0B0B0C] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#171717]"
                >
                  Check
                </button>
              </form>
              {pincodeStatus && (
                <div className="flex items-center gap-2 text-xs text-emerald-800 font-medium">
                  <FiCheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>{pincodeStatus.message}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Product Specifications Table */}
        {specifications && specifications.length > 0 && (
          <div className="border-t border-[#E5E5E5] pt-12 space-y-6">
            <div className="max-w-xl">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#A3A3A3]">
                PRECISION SPECIFICATIONS
              </span>
              <h2 className="text-2xl font-black text-[#0B0B0C] tracking-tight mt-1">
                Technical Details
              </h2>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-white">
              <table className="w-full text-left text-xs">
                <tbody>
                  {specifications.map((item, idx) => (
                    <tr
                      key={item.key + idx}
                      className={idx % 2 === 0 ? 'bg-[#F4F4F4]' : 'bg-white'}
                    >
                      <td className="w-1/3 py-3.5 px-6 font-mono font-bold text-[#737373] uppercase tracking-wider">
                        {item.key}
                      </td>
                      <td className="py-3.5 px-6 font-medium text-[#0B0B0C]">
                        {item.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Customer Reviews Section */}
        <div id="reviews-section" className="border-t border-[#E5E5E5] pt-12 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#A3A3A3]">
                VERIFIED VOICES
              </span>
              <h2 className="text-2xl font-black text-[#0B0B0C] tracking-tight mt-1">
                Customer Reviews
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#0B0B0C]">
              <FiStar className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>4.9 / 5.0 Rating based on verified purchases</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Reviews List (7 cols) */}
            <div className="space-y-4 lg:col-span-7">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl border border-[#E5E5E5] bg-white p-6 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0B0B0C]">{rev.author}</span>
                    <span className="text-[10px] text-[#A3A3A3] font-mono">{rev.date}</span>
                  </div>
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <FiStar key={i} className="h-3 w-3 fill-amber-400" />
                    ))}
                  </div>
                  <h4 className="text-xs font-bold text-[#0B0B0C]">{rev.title}</h4>
                  <p className="text-xs text-[#737373] leading-relaxed">{rev.content}</p>
                </div>
              ))}
            </div>

            {/* Leave a Review Form (5 cols) */}
            <div className="rounded-xl border border-[#E5E5E5] bg-[#F4F4F4] p-6 space-y-4 lg:col-span-5">
              <h3 className="text-sm font-black text-[#0B0B0C]">Write an Editorial Review</h3>
              <form onSubmit={handleReviewSubmit} className="space-y-3">
                <div>
                  <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={newReviewAuthor}
                    onChange={(e) => setNewReviewAuthor(e.target.value)}
                    placeholder="e.g. Julian Vance"
                    required
                    className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-xs outline-none focus:border-[#0B0B0C]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1">
                    Rating
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setNewReviewRating(num)}
                        className={`h-8 w-8 rounded-md font-bold text-xs transition ${
                          newReviewRating >= num ? 'bg-[#0B0B0C] text-white' : 'bg-white border border-[#E5E5E5] text-[#737373]'
                        }`}
                      >
                        {num}★
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block mb-1">
                    Review Message
                  </label>
                  <textarea
                    rows={4}
                    value={newReviewContent}
                    onChange={(e) => setNewReviewContent(e.target.value)}
                    placeholder="Share your detailed thoughts on craftsmanship, fit, and materials..."
                    required
                    className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-xs outline-none focus:border-[#0B0B0C]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#0B0B0C] py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#171717]"
                >
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Related Products Grid */}
        {relatedProducts?.length > 0 && (
          <div className="border-t border-[#E5E5E5] pt-12 space-y-6">
            <div className="flex items-end justify-between border-b border-[#E5E5E5] pb-4">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#A3A3A3]">
                  RECOMMENDED
                </span>
                <h2 className="text-2xl font-black text-[#0B0B0C] tracking-tight mt-1">
                  Related Products
                </h2>
              </div>
              <Link to="/shop" className="text-xs font-bold text-[#0B0B0C] hover:underline">
                Explore All →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.slice(0, 4).map((item) => (
                <ProductCard
                  key={item._id || item.id}
                  product={item}
                  onWishlistToggle={() => dispatch(toggleWishlist(item._id || item.id))}
                  onAddToCart={() => dispatch(addToCart({ productId: item._id || item.id, quantity: 1 }))}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};

export default ProductDetails;
