import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [200, 'Name cannot exceed 200 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      enum: {
        values: [
          'Grains, Flours & Staples',
          'Pulses & Dals',
          'Cooking Oils & Ghee',
          'Spices, Condiments & Sugar',
          'Dairy, Bakery & Beverages',
          'Packaged Foods & Snacks',
          'Household, Soap & Personal Care',
        ],
        message: 'Invalid category',
      },
    },
    unit: {
      type: String,
      required: [true, 'Unit is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
      default: '',
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    quantityAvailable: {
      type: Number,
      min: [0, 'Quantity cannot be negative'],
      default: 0,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    image: {
      type: String,
      trim: true,
      default: '',
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, price: 1 });
productSchema.index({ featured: 1 });

const Product = mongoose.model('Product', productSchema);

export default Product;
