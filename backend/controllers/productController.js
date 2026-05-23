import Product from '../models/Product.js';
import { AppError } from '../utils/AppError.js';
import { CATEGORIES } from '../seed/productsData.js';

const buildSort = (sort) => {
  switch (sort) {
    case 'price-asc':
      return { price: 1 };
    case 'price-desc':
      return { price: -1 };
    case 'name-asc':
      return { name: 1 };
    case 'name-desc':
      return { name: -1 };
    case 'newest':
      return { createdAt: -1 };
    default:
      return { name: 1 };
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const {
      q,
      category,
      inStock,
      featured,
      sort = 'name-asc',
      page = '1',
      limit = '100',
    } = req.query;

    const filter = {};

    if (category && category !== 'all') {
      if (!CATEGORIES.includes(category)) {
        throw new AppError('Invalid category filter', 400);
      }
      filter.category = category;
    }

    if (inStock === 'true') filter.inStock = true;
    if (inStock === 'false') filter.inStock = false;
    if (featured === 'true') filter.featured = true;

    if (q?.trim()) {
      const regex = new RegExp(q.trim(), 'i');
      filter.$or = [{ name: regex }, { description: regex }, { tags: regex }];
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 100));
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(filter).sort(buildSort(sort)).skip(skip).limit(limitNum).lean(),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      count: products.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

export const searchProducts = async (req, res, next) => {
  req.query.q = req.query.q || req.query.query;
  return getProducts(req, res, next);
};

export const getFeaturedProducts = async (req, res, next) => {
  req.query.featured = 'true';
  req.query.limit = req.query.limit || '12';
  return getProducts(req, res, next);
};

export const getProductsByCategory = async (req, res, next) => {
  req.query.category = decodeURIComponent(req.params.category);
  return getProducts(req, res, next);
};

export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).lean();

    if (!product) {
      throw new AppError('Product not found', 404);
    }

    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      throw new AppError('Product not found', 404);
    }

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      throw new AppError('Product not found', 404);
    }

    res.json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (_req, res, next) => {
  try {
    res.json({ success: true, data: CATEGORIES });
  } catch (error) {
    next(error);
  }
};
