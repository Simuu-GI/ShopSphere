import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleWishlist } from '../store/wishlistSlice';
import { addToCart } from '../store/cartSlice';
import { FiHeart, FiShoppingBag, FiTrash2, FiStar, FiArrowRight, FiCheck } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { products as allCatalogueProducts } from '../data/products';
import { getCategoryName, getProductImage } from '../utils/productUtils';

const Wishlist = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { wishlist } = useSelector((state) => state.wishlist);

  // Look up full product objects from stored IDs or items
  const savedProducts = wishlist.map((item) => {
    const id = typeof item === 'string' ? item : (item._id || item.id);
    return allCatalogueProducts.find((p) => (p._id || p.id) === id) || (typeof item === 'object' ? item : null);
  }).filter(Boolean);

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    const productId = product._id || product.id;
    dispatch(addToCart({ productId, quantity: 1 })).then(() => {
      toast.success(`${product.name} moved to cart`);
    });
  };

  const handleRemove = (e, productId) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(productId)).then(() => {
      toast.info('Item removed from wishlist');
    });
  };

  return (
    <div className="bg-white min-h-screen text-[#0B0B0C] pb-24">
      {/* Header */}
      <div className="border-b border-[#E5E5E5] bg-[#F4F4F4] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-mono uppercase tracking-widest text-[#737373]">
            SAVED PIECES
          </span>
          <h1 className="text-3xl font-black text-[#0B0B0C] tracking-tight mt-1">
            Your Wishlist ({savedProducts.length} {savedProducts.length === 1 ? 'item' : 'items'})
          </h1>
          <p className="text-xs text-[#737373] mt-1">
            Persisted in your local session. Move items to bag whenever you're ready to acquire.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {savedProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E5E5E5] bg-[#F4F4F4] py-24 text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#0B0B0C] shadow-sm">
              <FiHeart className="h-8 w-8" />
            </div>
            <h2 className="text-xl font-bold text-[#0B0B0C]">Your wishlist is empty</h2>
            <p className="mt-1 text-xs text-[#737373] max-w-sm">
              Save exceptional pieces while exploring our catalogue to keep track of your favorites.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0B0B0C] px-8 py-3.5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#171717]"
            >
              Explore Catalogue <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {savedProducts.map((product) => {
              const pId = product._id || product.id;
              const price = Number(product.price || 0);
              const img = getProductImage(product);
              const categoryTitle = getCategoryName(product);

              return (
                <div
                  key={pId}
                  className="group relative flex flex-col overflow-hidden rounded-lg border border-[#E5E5E5] bg-white transition hover:border-[#0B0B0C] hover:shadow-lg"
                >
                  {/* Image Container */}
                  <div className="relative aspect-square w-full bg-[#F4F4F4] overflow-hidden">
                    <img
                      src={img}
                      alt={product.name}
                      onClick={() => navigate(`/product/${pId}`)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                    />

                    {/* Delete Icon */}
                    <button
                      onClick={(e) => handleRemove(e, pId)}
                      className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#A3A3A3] hover:text-red-600 transition shadow-xs"
                      title="Remove from wishlist"
                    >
                      <FiTrash2 className="h-3.5 w-3.5" />
                    </button>

                    {/* In Stock Badge */}
                    <div className="absolute bottom-3 left-3">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 backdrop-blur-md border border-[#E5E5E5]">
                        <FiCheck className="h-3 w-3" /> In Stock
                      </span>
                    </div>
                  </div>

                  {/* Information & Action */}
                  <div className="flex-1 p-4 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#737373]">
                        {product.brand || product.categoryName}
                      </span>
                      <h3
                        onClick={() => navigate(`/product/${pId}`)}
                        className="font-bold text-sm text-[#0B0B0C] line-clamp-1 hover:underline cursor-pointer mt-0.5"
                      >
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1 text-amber-500 mt-1">
                        <FiStar className="h-3 w-3 fill-amber-400" />
                        <span className="text-xs font-bold text-[#0B0B0C]">{product.rating || 4.9}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#F4F4F4] pt-3">
                      <span className="text-base font-black text-[#0B0B0C]">
                        ₹{price.toLocaleString()}
                      </span>

                      {/* Move to Cart Button */}
                      <button
                        onClick={(e) => handleAddToCart(e, product)}
                        className="flex items-center gap-1.5 rounded-full bg-[#0B0B0C] px-4 py-2 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#171717] active:scale-95"
                      >
                        <FiShoppingBag className="h-3.5 w-3.5" /> Move to Bag
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
