# ShopSphere - Quick Setup Guide

## 🚀 Quick Start (5 Minutes)

### Step 1: Clone Repository
```bash
git clone <repository-url>
cd ShopSphere
```

### Step 2: Backend Setup
```bash
cd server
npm install

# Copy example env file
cp .env.example .env

# Edit .env file with your credentials:
# - MongoDB URI from MongoDB Atlas
# - JWT secrets
# - Cloudinary credentials
# - Email credentials (Gmail with app password)
# - Razorpay/Stripe keys (optional)
```

**MongoDB Atlas Setup (2 minutes):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/shopsphere?retryWrites=true&w=majority`
5. Update `.env` with this URI

**Gmail Setup for Email:**
1. Enable 2-factor authentication on Gmail
2. Create App Password: https://myaccount.google.com/apppasswords
3. Update `.env` with:
   - `SMTP_USER=your_email@gmail.com`
   - `SMTP_PASS=your_app_password`

### Step 3: Frontend Setup
```bash
cd ../client
npm install

# Update src/services/api.js if backend is not on localhost:5000
# Or create .env.local:
echo "VITE_API_URL=http://localhost:5000" > .env.local
```

### Step 4: Run Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
# Backend runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
# Frontend runs on http://localhost:5173
```

Visit http://localhost:5173

## 📊 Default Admin Account
```
Email: admin@shopsphere.com
Password: Admin@123456
```

## 🔧 Common Issues & Solutions

### Issue: "Cannot find module 'express'"
**Solution:**
```bash
cd server
npm install
```

### Issue: "MongoDB connection timeout"
**Solution:**
1. Verify MongoDB URI in .env
2. Check IP whitelist in MongoDB Atlas
3. Ensure you're connected to internet

### Issue: "CORS Error"
**Solution:**
- Ensure backend is running on correct port
- Check FRONTEND_URL in server/.env matches your frontend URL

### Issue: "Email not sending"
**Solution:**
1. Verify Gmail App Password (not regular password)
2. Check SMTP credentials in .env
3. Check email templates in utils/sendEmail.js

## 🗂️ Project Structure

```
ShopSphere/
├── server/
│   ├── controllers/      # Business logic
│   ├── models/           # Database schemas
│   ├── routes/           # API endpoints
│   ├── middlewares/      # Auth, error handling
│   ├── utils/            # Email, helpers
│   ├── validators/       # Input validation
│   ├── config/           # DB, Cloudinary
│   ├── .env              # Environment variables
│   ├── server.js         # Main server file
│   └── package.json
│
└── client/
    ├── src/
    │   ├── pages/        # Page components
    │   ├── components/   # Reusable components
    │   ├── store/        # Redux state
    │   ├── services/     # API calls
    │   ├── App.jsx       # Main app
    │   └── main.jsx      # Entry point
    ├── public/           # Static files
    ├── vite.config.js
    └── package.json
```

## 📝 Features Implemented

✅ User Authentication (Register, Login, Email Verification)
✅ Product Browsing & Filtering
✅ Shopping Cart
✅ Wishlist
✅ Checkout Process
✅ Order Management
✅ Product Reviews & Ratings
✅ Admin Dashboard
✅ User Profile Management
✅ Password Reset
✅ Responsive Design
✅ Security Features (JWT, bcrypt, Helmet, CORS)
✅ Rate Limiting
✅ Error Handling

## 🔑 Key Environment Variables

### Server (.env)
```
MONGODB_URI=your_mongodb_uri
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_secret

SMTP_HOST=smtp.gmail.com
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

CLOUDINARY_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret

RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret

STRIPE_SECRET_KEY=your_key
```

### Client (.env.local or .env)
```
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Production Deployment

### Backend (Render)
1. Push code to GitHub
2. Create Render account
3. Create Web Service connected to GitHub
4. Set environment variables
5. Deploy

### Frontend (Vercel)
1. Push code to GitHub
2. Connect Vercel to GitHub
3. Set build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Set environment variables
5. Deploy

## 📚 API Base URL
- Development: `http://localhost:5000/api`
- Production: `https://your-domain.com/api`

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Tailwind CSS](https://tailwindcss.com/)

## 💡 Pro Tips

1. **Development Mode:** Use `npm run dev` for hot reload
2. **Debugging:** Use browser DevTools and Node debugging
3. **Testing:** Create test accounts before going live
4. **Security:** Never commit .env files, always use .gitignore
5. **Performance:** Enable caching in production

## ✅ Checklist Before Production

- [ ] Update all passwords and secrets
- [ ] Setup production MongoDB database
- [ ] Configure production email service
- [ ] Setup payment gateway (Razorpay/Stripe)
- [ ] Enable HTTPS
- [ ] Setup domain name
- [ ] Configure CDN for images
- [ ] Setup monitoring/logging
- [ ] Create backup strategy
- [ ] Test all features thoroughly

## 🆘 Need Help?

- Check error logs: `server/logs/` or browser console
- Verify all .env variables are set
- Ensure all dependencies are installed
- Check MongoDB connection
- Verify Cloudinary credentials

---

**Happy Shopping! 🛍️**
