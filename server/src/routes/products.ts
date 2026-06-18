import { Router, Request, Response } from 'express';
import db from '../db';
import { validateCreateProduct } from '../middleware/validation';
import type { Product, ProductRow } from '../types/product';

const router = Router();

function mapRow(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    category: row.category,
    price: row.price,
    stock: row.stock,
    createdAt: row.createdAt,
  };
}

router.get('/', (req: Request, res: Response) => {
  try {
    const rows = db.prepare('SELECT * FROM products ORDER BY createdAt DESC').all() as ProductRow[];
    res.json(rows.map(mapRow));
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

router.get('/search', (req: Request, res: Response) => {
  try {
    const query = (req.query.q as string || '').trim();

    if (!query) {
      const rows = db.prepare('SELECT * FROM products ORDER BY createdAt DESC').all() as ProductRow[];
      res.json(rows.map(mapRow));
      return;
    }

    const rows = db
      .prepare('SELECT * FROM products WHERE LOWER(name) LIKE LOWER(?) ORDER BY createdAt DESC')
      .all(`%${query}%`) as ProductRow[];

    res.json(rows.map(mapRow));
  } catch (error) {
    console.error('Error searching products:', error);
    res.status(500).json({ error: 'Failed to search products' });
  }
});

router.post('/', validateCreateProduct, (req: Request, res: Response) => {
  try {
    const { name, description, category, price, stock } = req.body;

    const result = db
      .prepare(`
        INSERT INTO products (name, description, category, price, stock, createdAt)
        VALUES (?, ?, ?, ?, ?, datetime('now'))
      `)
      .run(name, description, category, price, stock);

    const row = db
      .prepare('SELECT * FROM products WHERE id = ?')
      .get(result.lastInsertRowid) as ProductRow;

    res.status(201).json(mapRow(row));
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

router.patch('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { stock } = req.body;

    if (stock === undefined || stock === null) {
      return res.status(400).json({ error: 'Stock value is required' });
    }

    if (typeof stock !== 'number' || stock < 0) {
      return res.status(400).json({ error: 'Stock must be a non-negative number' });
    }

    const result = db
      .prepare('UPDATE products SET stock = ? WHERE id = ?')
      .run(stock, id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const row = db
      .prepare('SELECT * FROM products WHERE id = ?')
      .get(id) as ProductRow;

    res.json(mapRow(row));
  } catch (error) {
    console.error('Error updating product stock:', error);
    res.status(500).json({ error: 'Failed to update product stock' });
  }
});

router.delete('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = db
      .prepare('DELETE FROM products WHERE id = ?')
      .run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

export default router;
