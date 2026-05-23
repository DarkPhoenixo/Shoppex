import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import Product from '../models/Product.js';
import productsData from './productsData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const seed = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error('❌ MONGODB_URI is missing. Copy backend/.env.example to backend/.env');
    process.exit(1);
  }

  if (productsData.length !== 100) {
    console.error(`❌ Expected 100 products, found ${productsData.length}`);
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log('📦 Connected to MongoDB');

    const deleted = await Product.deleteMany({});
    console.log(`🗑️  Cleared ${deleted.deletedCount} existing products`);

    const inserted = await Product.insertMany(productsData);
    console.log(`✅ Successfully seeded ${inserted.length} products`);

    const featuredCount = inserted.filter((p) => p.featured).length;
    const inStockCount = inserted.filter((p) => p.inStock).length;

    console.log(`   • Featured: ${featuredCount}`);
    console.log(`   • In stock: ${inStockCount}`);
    console.log(`   • Out of stock: ${inserted.length - inStockCount}`);

    await mongoose.disconnect();
    console.log('👋 Disconnected. Seed complete.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
};

seed();
