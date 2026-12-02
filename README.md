# ShopSphere - MERN Stack eCommerce Platform

A modern, fully functional, secure, and production-ready full-stack eCommerce platform built with MERN Stack (MongoDB, Express.js, React.js, Node.js).

## 🎯 Features

### Authentication & Security
- ✅ User Registration & Login with Email Verification
- ✅ JWT Authentication with Refresh Tokens
- ✅ Password Reset & Change Password
- ✅ Role-Based Access Control (User/Admin)
- ✅ HTTP-Only Cookies for Secure Token Storage
- ✅ bcryptjs Password Hashing
- ✅ Rate Limiting on Auth Routes
- ✅ XSS & NoSQL Injection Protection

### Shopping Features
- ✅ Browse Products with Advanced Filters
- ✅ Search & Filter by Category, Brand, Price, Rating
- ✅ Product Details with Multiple Images & Zoom
- ✅ Customer Reviews & Ratings
- ✅ Add to Cart & Update Quantity
- ✅ Wishlist Management
- ✅ Save for Later
- ✅ Coupon Code Application

### Checkout & Payments
- ✅ Address Management
- ✅ Multiple Payment Options:
  - Razorpay Integration
  - Stripe Integration
  - Cash on Delivery (COD)
- ✅ Order Confirmation & Tracking
- ✅ Invoice Generation

### Admin Dashboard
- ✅ Product Management (Add, Update, Delete)
- ✅ Category Management
- ✅ User Management
- ✅ Order Management & Status Updates
- ✅ Dashboard Analytics & Graphs
- ✅ Coupon Management
- ✅ Inventory Management

### UI/UX
- ✅ Modern Glassmorphism Design
- ✅ Responsive Design (Mobile, Tablet, Desktop)
- ✅ Smooth Animations with Framer Motion
- ✅ Dark/Light Mode Support (Ready)
- ✅ Loading Skeletons
- ✅ Toast Notifications

## 📋 Tech Stack

### Frontend
- **React.js** - UI Framework
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **Redux Toolkit** - State Management
- **Axios** - HTTP Client
- **React Router DOM** - Routing
- **Framer Motion** - Animations
- **React Icons** - Icons
- **React Toastify** - Notifications

### Backend
- **Node.js** - Runtime
- **Express.js** - Web Framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password Hashing
- **Nodemailer** - Email Service
- **Multer** - File Upload
- **Cloudinary** - Image Hosting
- **Stripe & Razorpay** - Payment Gateways

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas Account
- Cloudinary Account
- Razorpay/Stripe Account (for payments)

### Environment Setup

#### 1. MongoDB Atlas Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Get connection string
4. Whitelist your IP address

#### 2. Cloudinary Setup
1. Visit [Cloudinary](https://cloudinary.com/)
2. Sign up for free account
3. Get API credentials from Dashboard

#### 3. Razorpay Setup (Optional)
1. Go to [Razorpay](https://razorpay.com/)
2. Create merchant account
3. Get API Keys from Dashboard

#### 4. Stripe Setup (Optional)
1. Visit [Stripe](https://stripe.com/)
2. Create account
3. Get API Keys

### Installation

#### Backend Setup
```bash
cd server
npm install

# Create .env file
cp .env.example .env

# Update .env with your credentials
# MONGODB_URI=your_mongodb_uri
# JWT_SECRET=your_jwt_secret
# CLOUDINARY_NAME=your_cloudinary_name
# etc.

# Start development server
npm run dev

# Or production
npm start
```

#### Frontend Setup
```bash
cd client
npm install

# Create .env file (if needed)
# VITE_API_URL=http://localhost:5000/api

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
ShopSphere/
├── server/
│   ├── config/           # Database & Cloudinary config
│   ├── controllers/      # Route controllers
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middlewares/      # Custom middlewares
│   ├── validators/       # Input validators
│   ├── utils/            # Helper functions
│   ├── .env              # Environment variables
│   ├── .env.example      # Example env file
│   ├── server.js         # Entry point
│   └── package.json
│
└── client/
    ├── src/
    │   ├── components/   # Reusable components
    │   ├── pages/        # Page components
    │   ├── store/        # Redux store
    │   ├── services/     # API services
    │   ├── assets/       # Images & static files
    │   ├── App.jsx       # Main App component
    │   ├── main.jsx      # Entry point
    │   └── index.css
    ├── .env
    ├── vite.config.js
    ├── package.json
    └── index.html
```

## 🔐 Security Features

- ✅ Password Hashing with bcryptjs
- ✅ JWT Authentication & Refresh Tokens
- ✅ HTTP-Only Cookies
- ✅ CORS Protection
- ✅ Helmet Security Headers
- ✅ Express Rate Limiter
- ✅ XSS Protection
- ✅ NoSQL Injection Prevention
- ✅ Input Validation & Sanitization
- ✅ Environment Variables for Secrets
- ✅ Secure Password Reset Flow
- ✅ Email Verification OTP

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/verify-email` - Verify email with OTP
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/forgot-password` - Send password reset email
- `POST /api/auth/reset-password/:token` - Reset password
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Products Endpoints
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Cart Endpoints
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart` - Update cart item quantity
- `DELETE /api/cart/:productId` - Remove from cart

### Order Endpoints
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id` - Update order status (Admin)

### Payment Endpoints
- `POST /api/payment/razorpay` - Create Razorpay order
- `POST /api/payment/stripe` - Create Stripe payment
- `POST /api/payment/verify` - Verify payment

## 🗂️ Database Models

### User Schema
- name, email, password, role
- profilePicture, phone, isEmailVerified
- addresses[], wishlist[], cart[], orders[]
- passwordResetToken, emailVerificationCode

### Product Schema
- name, description, category, brand
- price, discount, discountedPrice
- images[], stock, specifications[]
- rating, reviews[], totalReviews
- isFeatured, isActive

### Order Schema
- user, items[], shippingAddress
- subtotal, discountAmount, shippingCharge, tax, totalAmount
- paymentMethod, paymentStatus, orderStatus
- orderHistory[], trackingNumber
- cancellationRequest, returnRequest

### Cart Schema
- user, items[], savedForLater[]
- couponApplied, subtotal, discountAmount
- shippingCharge, tax, total

## 🧪 Testing

### Backend Testing
```bash
cd server
npm test
```

### Frontend Testing
```bash
cd client
npm test
```

## 📦 Deployment

### Backend Deployment (Render/Heroku)
1. Create account on [Render](https://render.com) or [Heroku](https://heroku.com)
2. Connect GitHub repository
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Build frontend: `npm run build`
2. Deploy `dist` folder to [Vercel](https://vercel.com) or [Netlify](https://netlify.com)
3. Set API URL in environment

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000
# Kill process
kill -9 <PID>
```

### MongoDB Connection Error
- Verify connection string
- Check IP whitelist in MongoDB Atlas
- Ensure database name is correct

### Cloudinary Upload Error
- Verify API credentials
- Check file size limits
- Ensure cloud name is correct

### Payment Gateway Issues
- Verify API keys
- Check webhook configuration
- Test with provided test keys

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 📞 Support

For support, email support@shopsphere.com or open an issue on GitHub.

## 🎉 Acknowledgments

- React.js documentation
- Redux Toolkit documentation
- Tailwind CSS
- Express.js
- MongoDB documentation
- Stripe & Razorpay documentation

---

**Built with ❤️ by ShopSphere Team**
