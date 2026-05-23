import { z } from 'zod';

const categoryEnum = z.enum([
  'Grains, Flours & Staples',
  'Pulses & Dals',
  'Cooking Oils & Ghee',
  'Spices, Condiments & Sugar',
  'Dairy, Bakery & Beverages',
  'Packaged Foods & Snacks',
  'Household, Soap & Personal Care',
]);

export const productBodySchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(200),
  category: categoryEnum,
  unit: z.string().trim().min(1, 'Unit is required'),
  price: z.coerce.number().min(0, 'Price must be non-negative'),
  description: z.string().trim().max(1000).optional().default(''),
  inStock: z.boolean().optional().default(true),
  quantityAvailable: z.coerce.number().min(0).optional().default(0),
  featured: z.boolean().optional().default(false),
  image: z.string().trim().optional().default(''),
  tags: z.array(z.string().trim()).optional().default([]),
});

export const productUpdateSchema = productBodySchema.partial();

export const loginSchema = z.object({
  email: z.string().email('Valid email required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
