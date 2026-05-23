import { Router } from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
  getFeaturedProducts,
  getProductsByCategory,
  getCategories,
} from '../controllers/productController.js';
import { protectAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { productBodySchema, productUpdateSchema } from '../utils/productValidation.js';

const router = Router();

router.get('/categories', getCategories);
router.get('/search', searchProducts);
router.get('/featured', getFeaturedProducts);
router.get('/category/:category', getProductsByCategory);
router.get('/', getProducts);
router.get('/:id', getProductById);

router.post('/', protectAdmin, validate(productBodySchema), createProduct);
router.put('/:id', protectAdmin, validate(productUpdateSchema), updateProduct);
router.delete('/:id', protectAdmin, deleteProduct);

export default router;
