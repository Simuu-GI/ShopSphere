const Review = require('../models/Review');
const Product = require('../models/Product');

// Update Product Ratings helper
const updateProductRatings = async (productId) => {
  const reviews = await Review.find({ product: productId });
  
  const count = reviews.length;
  let avgRating = 0;
  
  if (count > 0) {
    const sum = reviews.reduce((acc, item) => item.rating + acc, 0);
    avgRating = Number((sum / count).toFixed(1));
  }

  await Product.findByIdAndUpdate(productId, {
    rating: avgRating,
    reviewsCount: count
  });
};

// Get Reviews for Product
exports.getProductReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate('user', 'name profilePicture')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: reviews.length, reviews });
  } catch (error) {
    next(error);
  }
};

// Create / Add Review
exports.createReview = async (req, res, next) => {
  try {
    const { productId, rating, comment } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Check if user already reviewed this product
    const alreadyReviewed = await Review.findOne({ product: productId, user: req.user.id });
    if (alreadyReviewed) {
      return res.status(400).json({
        success: false,
        message: 'Product already reviewed. Please edit your existing review instead.'
      });
    }

    const review = await Review.create({
      user: req.user.id,
      product: productId,
      name: req.user.name,
      rating: Number(rating),
      comment
    });

    await updateProductRatings(productId);

    res.status(201).json({
      success: true,
      message: 'Review added successfully',
      review
    });
  } catch (error) {
    next(error);
  }
};

// Update Review
exports.updateReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    let review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    // Check user ownership
    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this review' });
    }

    review.rating = Number(rating) || review.rating;
    review.comment = comment || review.comment;
    await review.save();

    await updateProductRatings(review.product);

    res.status(200).json({
      success: true,
      message: 'Review updated successfully',
      review
    });
  } catch (error) {
    next(error);
  }
};

// Delete Review
exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    // Check user ownership
    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this review' });
    }

    const productId = review.product;
    await Review.findByIdAndDelete(req.params.id);

    await updateProductRatings(productId);

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
