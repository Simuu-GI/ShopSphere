const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Category = require('../models/Category');

// Get Dashboard Analytics
exports.getDashboardStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    
    // Non-cancelled orders
    const orders = await Order.find({ orderStatus: { $ne: 'Cancelled' } });
    const totalOrders = orders.length;

    // Calculate revenue
    const totalRevenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);

    // Sales over time (monthly grouping)
    const monthlySales = await Order.aggregate([
      { $match: { orderStatus: { $ne: 'Cancelled' } } },
      {
        $group: {
          _id: { $month: "$createdAt" },
          revenue: { $sum: "$totalPrice" },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const graphData = monthlySales.map(item => ({
      name: months[item._id - 1] || `Month ${item._id}`,
      sales: Number(item.revenue.toFixed(2)),
      orders: item.count
    }));

    // Recent orders
    const recentOrders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    // Low stock products
    const lowStockProducts = await Product.find({ stock: { $lte: 5 } })
      .select('name stock brand price')
      .limit(5);

    // Category product counts
    const categoryCounts = await Product.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 }
        }
      }
    ]);
    // Populate categories
    const categoriesWithCount = [];
    for (const item of categoryCounts) {
      if (item._id) {
        const cat = await Category.findById(item._id);
        if (cat) {
          categoriesWithCount.push({
            name: cat.name,
            count: item.count
          });
        }
      }
    }

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue: Number(totalRevenue.toFixed(2)),
        graphData,
        recentOrders,
        lowStockProducts,
        categoryCounts: categoriesWithCount
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get All Users (Admin)
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: users.length, users });
  } catch (error) {
    next(error);
  }
};

// Update User Role (Admin)
exports.updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Prevent changing own role
    if (user._id.toString() === req.user.id) {
      return res.status(400).json({ success: false, message: 'Cannot edit your own role' });
    }

    user.role = role;
    await user.save();

    res.status(200).json({ success: true, message: 'User role updated successfully', user });
  } catch (error) {
    next(error);
  }
};

// Delete User (Admin)
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user._id.toString() === req.user.id) {
      return res.status(400).json({ success: false, message: 'Cannot delete your own account' });
    }

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, message: 'User account deleted successfully' });
  } catch (error) {
    next(error);
  }
};
