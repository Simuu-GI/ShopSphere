const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cloudinary = require('cloudinary').v2;

// Configure Cloudinary if keys exist
if (
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_CLOUD_NAME !== 'mock'
) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });
}

// Local storage backup directory
const uploadDir = path.join(__dirname, '../public/uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure Multer Disk Storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// File filter (images only)
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: fileFilter
});

// Middleware to handle uploads and transfer to Cloudinary if available
const uploadToCloudinary = async (req, res, next) => {
  // If files were uploaded, transfer to Cloudinary
  const isCloudinaryConfigured = process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_CLOUD_NAME !== 'mock';

  if (!isCloudinaryConfigured) {
    // Fallback: Rewrite local path for serving statically
    if (req.file) {
      const relativePath = `/uploads/${req.file.filename}`;
      req.file.path = relativePath;
    }
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        file.path = `/uploads/${file.filename}`;
      });
    }
    return next();
  }

  try {
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'shopsphere/profiles'
      });
      // Delete local file after upload
      fs.unlinkSync(req.file.path);
      req.file.path = result.secure_url;
      req.file.filename = result.public_id;
    }

    if (req.files && req.files.length > 0) {
      const uploadPromises = req.files.map(async (file) => {
        const result = await cloudinary.uploader.upload(file.path, {
          folder: 'shopsphere/products'
        });
        fs.unlinkSync(file.path);
        file.path = result.secure_url;
        file.filename = result.public_id;
        return file;
      });
      req.files = await Promise.all(uploadPromises);
    }
    next();
  } catch (error) {
    console.error('Cloudinary Upload Error:', error);
    // Continue with local files on error instead of breaking
    if (req.file) req.file.path = `/uploads/${req.file.filename}`;
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        file.path = `/uploads/${file.filename}`;
      });
    }
    next();
  }
};

module.exports = { upload, uploadToCloudinary };
