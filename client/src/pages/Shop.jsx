import React, { useEffect, useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productSlice';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist } from '../store/wishlistSlice';
import { 
  FiFilter, FiRefreshCw, FiSearch, FiGrid, 
  FiList, FiStar, FiCheck, FiX, FiChevronDown, FiSliders 
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';
import { categories, allBrands } from '../data/products';

const Shop = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const { products, loading } = useSelector((state) => state.products);
  const { wishlist } = useSelector((state) => state.wishlist);

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || 'all');
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [selectedRating, setSelectedRating] = useState(searchParams.get('rating') || '');
  const [onlyInStock, setOnlyInStock] = useState(searchParams.get('inStock') === 'true');
  const [selectedDiscount, setSelectedDiscount] = useState(searchParams.get('discount') || '');
  const [selectedSort, setSelectedSort] = useState(searchParams.get('sort') || 'popularity');

  // UI States
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Synchronize URL parameters with Redux fetching
  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    const brand = searchParams.get('brand') || 'all';
    const q = searchParams.get('search') || '';
    const minP = searchParams.get('minPrice') || '';
    const maxP = searchParams.get('maxPrice') || '';
    const rating = searchParams.get('rating') || '';
    const inStock = searchParams.get('inStock') === 'true';
    const discount = searchParams.get('discount') || '';
    const sort = searchParams.get('sort') || 'popularity';

    setSelectedCategory(cat);
    setSelectedBrand(brand);
    setSearchInput(q);
    setMinPrice(minP);
    setMaxPrice(maxP);
    setSelectedRating(rating);
    setOnlyInStock(inStock);
    setSelectedDiscount(discount);
    setSelectedSort(sort);

    dispatch(fetchProducts({
      category: cat,
      brand,
      search: q,
      minPrice: minP,
      maxPrice: maxP,
      rating,
      inStock,
      discount,
      sort
    }));
  }, [dispatch, searchParams]);

  // Apply filters to URL
  const applyFilters = (newParams = {}) => {
    const updated = {
      category: selectedCategory,
      brand: selectedBrand,
      search: searchInput,
      minPrice,
      maxPrice,
      rating: selectedRating,
      inStock: onlyInStock ? 'true' : '',
      discount: selectedDiscount,
      sort: selectedSort,
      ...newParams
    };

    const clean = {};
    Object.keys(updated).forEach((key) => {
      if (updated[key] && updated[key] !== 'all' && updated[key] !== '') {
        clean[key] = updated[key];
      }
    });

    setSearchParams(clean);
  };

  const handleCategorySelect = (catSlug) => {
    setSelectedCategory(catSlug);
    applyFilters({ category: catSlug });
  };

  const handleBrandSelect = (brandName) => {
    setSelectedBrand(brandName);
    applyFilters({ brand: brandName });
  };

  const handleSortSelect = (sortVal) => {
    setSelectedSort(sortVal);
    applyFilters({ sort: sortVal });
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSearchInput('');
    setMinPrice('');
    setMaxPrice('');
    setSelectedRating('');
    setOnlyInStock(false);
    setSelectedDiscount('');
    setSelectedSort('popularity');
    setSearchParams({});
  };

  const handleAddToCart = (product) => {
    const productId = product._id || product.id;
    dispatch(addToCart({ productId, quantity: 1 })).then(() => {
      toast.success(`${product.name} added to cart`);
    });
  };

  const handleWishlistToggle = (product) => {
    const productId = product._id || product.id;
    dispatch(toggleWishlist(productId)).then(() => {
      const isFav = wishlist.some((id) => id === productId || id?._id === productId);
      toast.success(isFav ? 'Removed from wishlist' : 'Saved to wishlist');
    });
  };

  // Find active category label
  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);
  const activeCategoryTitle = activeCategoryObj ? activeCategoryObj.name : 'All Products';

  return (
    <div className="bg-white min-h-screen text-[#0B0B0C] pb-24">
      {/* Header Banner - Clean Minimalist Editorial Banner */}
      <div className="border-b border-[#E5E5E5] bg-[#F4F4F4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#737373]">
                CATALOGUE / 09 CATEGORIES
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-[#0B0B0C] tracking-tight mt-1">
                {activeCategoryTitle}
              </h1>
              <p className="text-xs text-[#737373] mt-1.5 max-w-xl">
                {activeCategoryObj?.description || 'Curated minimalist goods engineered for quality, endurance, and everyday refinement.'}
              </p>
            </div>

            {/* View Switcher & Result Count */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-[#737373]">
                {products.length} {products.length === 1 ? 'Product' : 'Products'} Found
              </span>

              <div className="flex items-center rounded-lg border border-[#E5E5E5] bg-white p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-md transition ${viewMode === 'grid' ? 'bg-[#0B0B0C] text-white' : 'text-[#737373] hover:text-[#0B0B0C]'}`}
                  title="Grid View"
                >
                  <FiGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-md transition ${viewMode === 'list' ? 'bg-[#0B0B0C] text-white' : 'text-[#737373] hover:text-[#0B0B0C]'}`}
                  title="List View"
                >
                  <FiList className="h-4 w-4" />
                </button>
              </div>

              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="lg:hidden flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-xs font-bold"
              >
                <FiSliders className="h-3.5 w-3.5" /> Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Catalog Layout */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* 5. SIDEBAR FILTERS (Categories, Price, Brand, Rating, Availability, Discount) */}
          <aside className={`space-y-6 lg:block ${mobileFilterOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-xs space-y-6 sticky top-24">
              <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0B0B0C] flex items-center gap-2">
                  <FiFilter className="h-3.5 w-3.5" /> Filters
                </h3>
                <button
                  onClick={handleResetFilters}
                  className="text-xs font-bold text-[#737373] hover:text-[#0B0B0C] underline"
                >
                  Clear All
                </button>
              </div>

              {/* Keyword Search */}
              <div className="space-y-2">
                <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373]">
                  Keyword Search
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && applyFilters({ search: searchInput })}
                    placeholder="Search goods..."
                    className="w-full rounded-lg border border-[#E5E5E5] bg-[#F4F4F4] py-2 pl-8 pr-3 text-xs outline-none focus:border-[#0B0B0C] focus:bg-white"
                  />
                  <FiSearch className="absolute left-2.5 top-2.5 text-[#A3A3A3] h-3.5 w-3.5" />
                </div>
              </div>

              {/* 1. Category Filter (9 Categories) */}
              <div className="space-y-2.5 border-t border-[#E5E5E5] pt-4">
                <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block">
                  Category (09)
                </label>
                <div className="space-y-1">
                  <button
                    onClick={() => handleCategorySelect('all')}
                    className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
                      selectedCategory === 'all'
                        ? 'bg-[#0B0B0C] text-white font-bold'
                        : 'text-[#242424] hover:bg-[#F4F4F4]'
                    }`}
                  >
                    <span>All Categories</span>
                  </button>

                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => handleCategorySelect(c.slug)}
                      className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
                        selectedCategory === c.slug
                          ? 'bg-[#0B0B0C] text-white font-bold'
                          : 'text-[#242424] hover:bg-[#F4F4F4]'
                      }`}
                    >
                      <span>{c.name}</span>
                      <span className={`text-[10px] ${selectedCategory === c.slug ? 'text-zinc-300' : 'text-[#A3A3A3]'}`}>
                        {c.count.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Price Range Filter */}
              <div className="space-y-2.5 border-t border-[#E5E5E5] pt-4">
                <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block">
                  Price Range (₹)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="rounded-lg border border-[#E5E5E5] bg-[#F4F4F4] px-3 py-1.5 text-xs outline-none focus:border-[#0B0B0C] focus:bg-white"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="rounded-lg border border-[#E5E5E5] bg-[#F4F4F4] px-3 py-1.5 text-xs outline-none focus:border-[#0B0B0C] focus:bg-white"
                  />
                </div>
                <button
                  onClick={() => applyFilters({ minPrice, maxPrice })}
                  className="w-full rounded-lg bg-[#0B0B0C] py-2 text-xs font-bold text-white transition hover:bg-[#171717]"
                >
                  Apply Price
                </button>
              </div>

              {/* 3. Brand Filter */}
              <div className="space-y-2.5 border-t border-[#E5E5E5] pt-4">
                <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block">
                  Brand Studio
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => handleBrandSelect(e.target.value)}
                  className="w-full rounded-lg border border-[#E5E5E5] bg-[#F4F4F4] px-3 py-2 text-xs outline-none focus:border-[#0B0B0C] focus:bg-white"
                >
                  <option value="all">All Brands</option>
                  {allBrands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* 4. Customer Rating Filter */}
              <div className="space-y-2 border-t border-[#E5E5E5] pt-4">
                <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block">
                  Customer Rating
                </label>
                <div className="space-y-1">
                  {[
                    { val: '4.8', label: '4.8 ★ and above' },
                    { val: '4.5', label: '4.5 ★ and above' },
                    { val: '4.0', label: '4.0 ★ and above' },
                  ].map((r) => (
                    <button
                      key={r.val}
                      onClick={() => {
                        const newR = selectedRating === r.val ? '' : r.val;
                        setSelectedRating(newR);
                        applyFilters({ rating: newR });
                      }}
                      className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-xs transition ${
                        selectedRating === r.val
                          ? 'bg-[#0B0B0C] text-white font-bold'
                          : 'text-[#242424] hover:bg-[#F4F4F4]'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <FiStar className="h-3 w-3 fill-amber-400 text-amber-400" /> {r.label}
                      </span>
                      {selectedRating === r.val && <FiCheck className="h-3 w-3" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* 5. Availability Filter (In Stock Only) */}
              <div className="border-t border-[#E5E5E5] pt-4">
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={onlyInStock}
                    onChange={(e) => {
                      setOnlyInStock(e.target.checked);
                      applyFilters({ inStock: e.target.checked ? 'true' : '' });
                    }}
                    className="h-4 w-4 rounded-sm border-[#A3A3A3] text-[#0B0B0C] accent-[#0B0B0C] focus:ring-0"
                  />
                  <span className="text-xs font-bold text-[#0B0B0C]">In Stock Only</span>
                </label>
              </div>

              {/* 6. Discount Filter */}
              <div className="space-y-2 border-t border-[#E5E5E5] pt-4">
                <label className="text-[11px] font-mono uppercase tracking-wider text-[#737373] block">
                  Minimum Discount
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {['10', '15', '20'].map((d) => (
                    <button
                      key={d}
                      onClick={() => {
                        const newD = selectedDiscount === d ? '' : d;
                        setSelectedDiscount(newD);
                        applyFilters({ discount: newD });
                      }}
                      className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                        selectedDiscount === d
                          ? 'bg-[#0B0B0C] text-white'
                          : 'bg-[#F4F4F4] text-[#242424] hover:bg-[#E5E5E5]'
                      }`}
                    >
                      {d}%+ Off
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Right Product Grid Column */}
          <main className="lg:col-span-3 space-y-6">
            {/* Sorting Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#E5E5E5] bg-white p-3.5">
              <span className="text-xs text-[#737373]">
                Displaying <strong className="text-[#0B0B0C]">{products.length}</strong> items
              </span>

              {/* Sort by: Popularity, Price Low-High, Price High-Low, Newest Arrivals, Customer Rating */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#737373]">Sort By:</span>
                <select
                  value={selectedSort}
                  onChange={(e) => handleSortSelect(e.target.value)}
                  className="rounded-lg border border-[#E5E5E5] bg-[#F4F4F4] px-3 py-1.5 text-xs font-bold text-[#0B0B0C] outline-none focus:border-[#0B0B0C]"
                >
                  <option value="popularity">Popularity</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Newest Arrivals</option>
                  <option value="rating">Customer Rating</option>
                </select>
              </div>
            </div>

            {/* Products Render Grid / List */}
            {loading ? (
              <ProductGridSkeleton count={9} />
            ) : products.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#E5E5E5] bg-[#F4F4F4] p-16 text-center space-y-4">
                <p className="text-base font-bold text-[#0B0B0C]">No products match your criteria</p>
                <p className="text-xs text-[#737373] max-w-sm mx-auto">
                  Try adjusting or clearing your filters to explore our full selection of goods.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="rounded-full bg-[#0B0B0C] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#171717]"
                >
                  Reset All Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard
                    key={product._id || product.id}
                    product={product}
                    onWishlistToggle={() => handleWishlistToggle(product)}
                    onAddToCart={() => handleAddToCart(product)}
                    onQuickView={(p) => setQuickViewProduct(p)}
                  />
                ))}
              </div>
            ) : (
              /* List View Mode */
              <div className="space-y-4">
                {products.map((product) => {
                  const pId = product._id || product.id;
                  const img = product.images?.[0] || product.image;
                  return (
                    <div
                      key={pId}
                      className="group flex flex-col sm:flex-row items-center gap-6 rounded-xl border border-[#E5E5E5] bg-white p-4 transition hover:border-[#0B0B0C] hover:shadow-md"
                    >
                      <img
                        src={img}
                        alt={product.name}
                        onClick={() => navigate(`/product/${pId}`)}
                        className="h-36 w-36 shrink-0 rounded-lg object-cover cursor-pointer bg-[#F4F4F4]"
                      />
                      <div className="flex-1 space-y-1.5 text-left w-full">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#737373]">
                          {product.brand} • {product.categoryName}
                        </span>
                        <h3
                          onClick={() => navigate(`/product/${pId}`)}
                          className="text-base font-bold text-[#0B0B0C] hover:underline cursor-pointer"
                        >
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#737373] line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          <span className="text-base font-black text-[#0B0B0C]">₹{product.price?.toLocaleString()}</span>
                          {product.originalPrice && (
                            <span className="text-xs text-[#A3A3A3] line-through">₹{product.originalPrice?.toLocaleString()}</span>
                          )}
                          {product.discount > 0 && (
                            <span className="rounded-full bg-[#0B0B0C] px-2 py-0.5 text-[9px] font-bold text-white">
                              -{product.discount}%
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex sm:flex-col gap-2 w-full sm:w-auto shrink-0">
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="flex-1 sm:flex-none rounded-full bg-[#0B0B0C] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#171717]"
                        >
                          Add to Cart
                        </button>
                        <button
                          onClick={() => setQuickViewProduct(product)}
                          className="flex-1 sm:flex-none rounded-full border border-[#E5E5E5] px-4 py-2.5 text-xs font-bold text-[#0B0B0C] hover:bg-[#F4F4F4]"
                        >
                          Quick View
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};

export default Shop;
