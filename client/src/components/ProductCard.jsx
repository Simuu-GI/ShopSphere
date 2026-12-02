import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingBag, FiStar, FiEye } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { getCategoryName, getProductImage } from '../utils/productUtils';

const ProductCard = ({ product, onWishlistToggle, onAddToCart, onQuickView }) => {
  const { wishlist } = useSelector((state) => state.wishlist);
  if (!product) return null;

  const productId = product._id || product.id;
  const price = Number(product.price || 0);
  const originalPrice = product.originalPrice || (product.discount > 0 ? Math.round(price * (1 + product.discount / 100)) : null);
  const isWishlisted = wishlist?.some((id) => (typeof id === 'string' ? id : (id?._id || id?.id)) === productId);

  const imageUrl = getProductImage(product);
  const categoryName = getCategoryName(product);
  const brandName = typeof product.brand === 'string' ? product.brand : 'ShopSphere Studio';
  const rating = Number(product.rating || 4.8).toFixed(1);
  const numReviews = product.reviewsCount || product.numReviews || 24;

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onWishlistToggle?.(product);
  };

  const handleCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart?.(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-[#E5E5E5] bg-white transition-all duration-300 hover:border-[#0B0B0C] hover:shadow-lg">
      {/* Image Container with Zoom Effect */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#F4F4F4]">
        <Link to={`/product/${productId}`} className="block h-full w-full">
          <img
            src={imageUrl}
            alt={product.name || 'ShopSphere Product'}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Badges / Discount */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          {product.discount > 0 && (
            <span className="rounded-full bg-[#0B0B0C] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
              -{product.discount}%
            </span>
          )}
          {(product.isNewArrival || product.isNewProduct) && (
            <span className="rounded-full border border-[#0B0B0C] bg-white px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#0B0B0C]">
              New
            </span>
          )}
        </div>

        {/* Floating Quick Actions (Wishlist & Quick View) */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 opacity-0 transition-all duration-300 transform translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 z-10">
          <button
            type="button"
            onClick={handleWishlist}
            className={`flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E5E5] bg-white shadow-sm transition hover:scale-110 ${
              isWishlisted ? 'text-red-600 border-red-200' : 'text-[#0B0B0C] hover:bg-[#F4F4F4]'
            }`}
            title="Save to Wishlist"
          >
            <FiHeart className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-red-600' : ''}`} />
          </button>

          <button
            type="button"
            onClick={handleQuickView}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#0B0B0C] shadow-sm transition hover:scale-110 hover:bg-[#F4F4F4]"
            title="Quick View"
          >
            <FiEye className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Quick Add to Cart Drawer Button on Hover */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 transition-all duration-300 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 z-10">
          <button
            type="button"
            onClick={handleCart}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0B0B0C] py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#171717] active:scale-95"
          >
            <FiShoppingBag className="h-3.5 w-3.5" /> Add to Cart
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col justify-between p-4 bg-white">
        <div>
          {/* Brand & Rating Bar */}
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-mono font-bold uppercase tracking-widest text-[#737373]">
              {brandName}
            </span>
            <div className="flex items-center gap-1 font-bold text-[#0B0B0C]">
              <FiStar className="h-3 w-3 fill-amber-400 text-amber-400" />
              <span>{rating}</span>
              <span className="text-[#A3A3A3] font-normal">({numReviews})</span>
            </div>
          </div>

          {/* Product Name */}
          <Link to={`/product/${productId}`} className="block mt-1.5">
            <h3 className="text-sm font-bold text-[#0B0B0C] line-clamp-1 hover:underline">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Price & Category */}
        <div className="mt-3 flex items-baseline justify-between border-t border-[#F4F4F4] pt-2.5">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-black text-[#0B0B0C]">
              ₹{price.toLocaleString()}
            </span>
            {originalPrice && originalPrice > price && (
              <span className="text-xs font-medium text-[#A3A3A3] line-through">
                ₹{originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <span className="text-[10px] uppercase font-bold text-[#737373] tracking-wider">
            {categoryName}
          </span>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
