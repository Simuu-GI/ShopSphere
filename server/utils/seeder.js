const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');

const seedInitialData = async () => {
  try {
    // 1. Seed Default Admin & User if empty
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('Seeding default users...');
      await User.create([
        {
          name: 'ShopSphere Admin',
          email: 'admin@shopsphere.com',
          password: 'Admin@123456',
          role: 'admin',
          isVerified: true
        },
        {
          name: 'VIP Customer',
          email: 'user@shopsphere.com',
          password: 'User@123456',
          role: 'user',
          isVerified: true
        }
      ]);
      console.log('Default users created successfully.');
    }

    // 2. Seed Default Categories if empty
    const categoryCount = await Category.countDocuments();
    let categoriesMap = {};
    if (categoryCount === 0) {
      console.log('Seeding default categories...');
      const createdCategories = await Category.create([
        {
          name: 'Electronics',
          slug: 'electronics',
          description: 'High-tech gadgets, smartphones and digital electronics.',
          image: { url: 'https://images.unsplash.com/photo-1498049860654-af1a5c566876?w=600', public_id: 'sample_electronics' }
        },
        {
          name: 'Fashion',
          slug: 'fashion',
          description: 'Trending clothing, stylish apparel and premium accessories.',
          image: { url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600', public_id: 'sample_fashion' }
        },
        {
          name: 'Audio & Gear',
          slug: 'audio-gear',
          description: 'Immersive sound systems, wireless headphones and speakers.',
          image: { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600', public_id: 'sample_audio' }
        },
        {
          name: 'Home & Living',
          slug: 'home-living',
          description: 'Modern furniture, home automation and interior essentials.',
          image: { url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600', public_id: 'sample_home' }
        }
      ]);

      createdCategories.forEach(cat => {
        categoriesMap[cat.slug] = cat._id;
      });
      console.log('Default categories created successfully.');
    } else {
      const existingCategories = await Category.find();
      existingCategories.forEach(cat => {
        categoriesMap[cat.slug] = cat._id;
      });
    }

    // 3. Seed Default Products if empty
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('Seeding default products...');
      const defaultCategory = Object.values(categoriesMap)[0];
      await Product.create([
        {
          name: 'Pro Noise-Canceling Wireless Headphones',
          description: 'Experience studio-grade active noise cancellation with 40-hour battery life and ultra-comfortable memory foam earcups.',
          category: categoriesMap['audio-gear'] || defaultCategory,
          brand: 'SonicPro',
          price: 299.99,
          discount: 15,
          stock: 45,
          rating: 4.8,
          reviewsCount: 38,
          images: [
            { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', public_id: 'product_headphones_1' }
          ],
          specifications: [
            { key: 'Connectivity', value: 'Bluetooth 5.3 & 3.5mm Jack' },
            { key: 'Battery Life', value: 'Up to 40 hours' },
            { key: 'Noise Cancellation', value: 'Active Hybrid ANC' }
          ],
          isFeatured: true,
          isTrending: true,
          isBestSeller: true
        },
        {
          name: 'Ultra-Slim OLED Smartwatch Series 7',
          description: 'Track your health, heart rate, GPS activity and notifications on a vivid edge-to-edge Retina display.',
          category: categoriesMap['electronics'] || defaultCategory,
          brand: 'PulseTech',
          price: 249.99,
          discount: 10,
          stock: 30,
          rating: 4.7,
          reviewsCount: 22,
          images: [
            { url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800', public_id: 'product_smartwatch_1' }
          ],
          specifications: [
            { key: 'Display', value: '1.9" AMOLED Touchscreen' },
            { key: 'Water Resistance', value: '50 Meters (5 ATM)' }
          ],
          isFeatured: true,
          isTrending: true
        },
        {
          name: 'Handcrafted Minimalist Leather Backpack',
          description: 'Premium full-grain leather backpack featuring a padded 15-inch laptop compartment and water-resistant finish.',
          category: categoriesMap['fashion'] || defaultCategory,
          brand: 'UrbanCraft',
          price: 149.99,
          discount: 20,
          stock: 25,
          rating: 4.9,
          reviewsCount: 45,
          images: [
            { url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800', public_id: 'product_backpack_1' }
          ],
          specifications: [
            { key: 'Material', value: '100% Genuine Grain Leather' },
            { key: 'Capacity', value: '22 Liters' }
          ],
          isBestSeller: true,
          isFlashSale: true
        },
        {
          name: 'Ergonomic Mesh Office Chair Pro',
          description: 'Breathable mesh lumbar support chair designed for maximum comfort during long work hours.',
          category: categoriesMap['home-living'] || defaultCategory,
          brand: 'ErgoMax',
          price: 199.99,
          discount: 12,
          stock: 18,
          rating: 4.6,
          reviewsCount: 19,
          images: [
            { url: 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?w=800', public_id: 'product_chair_1' }
          ],
          isFeatured: true
        }
      ]);
      console.log('Default products created successfully.');
    }

    // 4. Seed Default Coupon if empty
    const couponCount = await Coupon.countDocuments();
    if (couponCount === 0) {
      console.log('Seeding default coupons...');
      await Coupon.create({
        code: 'WELCOME10',
        discountPercentage: 10,
        expiryDate: new Date('2030-01-01'),
        minOrderAmount: 50,
        maxDiscountAmount: 100,
        isActive: true
      });
      console.log('Default coupons created successfully.');
    }

  } catch (error) {
    console.error('Error seeding initial data:', error.message);
  }
};

module.exports = seedInitialData;
