import { Request, Response, NextFunction } from 'express';
import type { CreateProductInput } from '../types/product';

const VALID_CATEGORIES = [
  'Electronics',
  'Clothing',
  'Home & Kitchen',
  'Books',
  'Sports',
] as const;

export function validateCreateProduct(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const { name, description, category, price, stock } = req.body;
  const errors: string[] = [];

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    errors.push('Name is required and must be a non-empty string');
  } else if (name.trim().length > 200) {
    errors.push('Name must be 200 characters or less');
  }

  if (!description || typeof description !== 'string' || description.trim().length === 0) {
    errors.push('Description is required and must be a non-empty string');
  } else if (description.trim().length > 1000) {
    errors.push('Description must be 1000 characters or less');
  }

  if (!category || typeof category !== 'string' || !VALID_CATEGORIES.includes(category as typeof VALID_CATEGORIES[number])) {
    errors.push(`Category must be one of: ${VALID_CATEGORIES.join(', ')}`);
  }

  const parsedPrice = Number(price);
  if (price === undefined || price === null || isNaN(parsedPrice) || parsedPrice < 0) {
    errors.push('Price must be a non-negative number');
  }

  const parsedStock = Number(stock);
  if (stock === undefined || stock === null || isNaN(parsedStock) || !Number.isInteger(parsedStock) || parsedStock < 0) {
    errors.push('Stock must be a non-negative integer');
  }

  if (errors.length > 0) {
    res.status(400).json({ error: 'Validation failed', details: errors });
    return;
  }

  req.body = {
    name: name.trim(),
    description: description.trim(),
    category: category.trim(),
    price: parsedPrice,
    stock: parsedStock,
  } satisfies CreateProductInput;

  next();
}

export { VALID_CATEGORIES };
