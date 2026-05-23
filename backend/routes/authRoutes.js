import { Router } from 'express';
import { loginAdmin, getMe } from '../controllers/authController.js';
import { protectAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { loginSchema } from '../utils/productValidation.js';

const router = Router();

router.post('/login', validate(loginSchema), loginAdmin);
router.get('/me', protectAdmin, getMe);

export default router;
