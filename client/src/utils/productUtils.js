/**
 * Product Data Normalization Utilities
 * Safely extracts fields from both MongoDB (Mongoose objects, ref populated objects)
 * and client-side mock objects to prevent fatal React render crashes.
 */

export const getCategoryName = (product) => {
  if (!product) return 'General';
  if (product.categoryName && typeof product.categoryName === 'string') {
    return product.categoryName;
  }
  if (product.category) {
    if (typeof product.category === 'string') return product.category;
    if (typeof product.category === 'object' && product.category.name) {
      return product.category.name;
    }
  }
  return 'General';
};

export const getCategorySlug = (product) => {
  if (!product) return 'all';
  if (product.category) {
    if (typeof product.category === 'string') return product.category.toLowerCase();
    if (typeof product.category === 'object') {
      return (product.category.slug || product.category.name || 'all').toLowerCase();
    }
  }
  if (product.categoryName && typeof product.categoryName === 'string') {
    return product.categoryName.toLowerCase();
  }
  return 'all';
};

export const getProductImage = (product) => {
  if (!product) {
    return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80';
  }

  // Check images array first
  if (Array.isArray(product.images) && product.images.length > 0) {
    const first = product.images[0];
    if (typeof first === 'string') return first;
    if (first && typeof first === 'object' && first.url) return first.url;
  }

  // Check single image property
  if (typeof product.image === 'string') return product.image;
  if (product.image && typeof product.image === 'object' && product.image.url) {
    return product.image.url;
  }

  return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80';
};

export const getProductImages = (product) => {
  if (!product) return [];
  const list = [];

  if (Array.isArray(product.images) && product.images.length > 0) {
    product.images.forEach((img) => {
      if (typeof img === 'string') list.push(img);
      else if (img && typeof img === 'object' && img.url) list.push(img.url);
    });
  }

  if (list.length === 0) {
    if (typeof product.image === 'string') list.push(product.image);
    else if (product.image && typeof product.image === 'object' && product.image.url) {
      list.push(product.image.url);
    }
  }

  if (list.length === 0) {
    list.push('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80');
  }

  return list;
};

export const getProductSpecs = (product) => {
  if (!product || !product.specifications) return [];

  // MongoDB schema: array of { key: String, value: String }
  if (Array.isArray(product.specifications)) {
    return product.specifications.map((item) => ({
      key: item.key || 'Specification',
      value: String(item.value || '')
    }));
  }

  // Object mapping: { Key: 'Value' }
  if (typeof product.specifications === 'object') {
    return Object.entries(product.specifications).map(([key, val]) => ({
      key,
      value: typeof val === 'object' ? JSON.stringify(val) : String(val)
    }));
  }

  return [];
};
