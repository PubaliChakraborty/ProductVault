import type Database from 'better-sqlite3';
import type { CreateProductInput } from './types/product';

const seedData: CreateProductInput[] = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium over-ear headphones with active noise cancellation and 30-hour battery life.',
    category: 'Electronics',
    price: 149.99,
    stock: 45,
  },
  {
    name: '4K Ultra HD Smart TV 55"',
    description: '55-inch LED smart TV with HDR10+, built-in streaming apps, and voice control.',
    category: 'Electronics',
    price: 599.99,
    stock: 12,
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit mechanical keyboard with Cherry MX switches and programmable macros.',
    category: 'Electronics',
    price: 89.99,
    stock: 28,
  },
  {
    name: 'USB-C Laptop Charger 65W',
    description: 'Universal USB-C power adapter compatible with most modern laptops and tablets.',
    category: 'Electronics',
    price: 34.99,
    stock: 67,
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: 'Waterproof portable speaker with 360° sound and 12-hour playtime.',
    category: 'Electronics',
    price: 59.99,
    stock: 3,
  },
  {
    name: 'Classic Cotton T-Shirt',
    description: 'Soft 100% cotton crew neck t-shirt available in multiple colors.',
    category: 'Clothing',
    price: 19.99,
    stock: 120,
  },
  {
    name: 'Slim Fit Denim Jeans',
    description: 'Stretch denim jeans with a modern slim fit and five-pocket styling.',
    category: 'Clothing',
    price: 49.99,
    stock: 55,
  },
  {
    name: 'Waterproof Rain Jacket',
    description: 'Lightweight breathable rain jacket with sealed seams and adjustable hood.',
    category: 'Clothing',
    price: 79.99,
    stock: 8,
  },
  {
    name: 'Wool Blend Winter Scarf',
    description: 'Cozy wool blend scarf with classic plaid pattern for cold weather.',
    category: 'Clothing',
    price: 24.99,
    stock: 0,
  },
  {
    name: 'Running Sneakers',
    description: 'Lightweight running shoes with cushioned sole and breathable mesh upper.',
    category: 'Clothing',
    price: 89.99,
    stock: 34,
  },
  {
    name: 'Stainless Steel Cookware Set',
    description: '10-piece stainless steel pots and pans set with glass lids.',
    category: 'Home & Kitchen',
    price: 199.99,
    stock: 15,
  },
  {
    name: 'Programmable Coffee Maker',
    description: '12-cup drip coffee maker with programmable timer and auto shut-off.',
    category: 'Home & Kitchen',
    price: 44.99,
    stock: 22,
  },
  {
    name: 'Non-Stick Frying Pan 12"',
    description: 'Heavy-duty non-stick skillet with ergonomic handle and even heat distribution.',
    category: 'Home & Kitchen',
    price: 29.99,
    stock: 5,
  },
  {
    name: 'Memory Foam Pillow',
    description: 'Contoured memory foam pillow for neck support and better sleep quality.',
    category: 'Home & Kitchen',
    price: 39.99,
    stock: 48,
  },
  {
    name: 'Robot Vacuum Cleaner',
    description: 'Smart robot vacuum with app control, mapping, and self-charging dock.',
    category: 'Home & Kitchen',
    price: 299.99,
    stock: 9,
  },
  {
    name: 'The Art of Programming',
    description: 'Comprehensive guide to software design patterns and best practices.',
    category: 'Books',
    price: 34.99,
    stock: 30,
  },
  {
    name: 'Mystery at Midnight Manor',
    description: 'A gripping thriller novel set in a haunted Victorian mansion.',
    category: 'Books',
    price: 14.99,
    stock: 75,
  },
  {
    name: 'Healthy Cooking for Beginners',
    description: 'Easy recipes and meal prep tips for nutritious home cooking.',
    category: 'Books',
    price: 22.99,
    stock: 2,
  },
  {
    name: 'World History Encyclopedia',
    description: 'Illustrated encyclopedia covering major civilizations and historical events.',
    category: 'Books',
    price: 49.99,
    stock: 18,
  },
  {
    name: 'Yoga Mat with Carrying Strap',
    description: 'Extra thick non-slip yoga mat with alignment lines and carrying strap.',
    category: 'Sports',
    price: 27.99,
    stock: 60,
  },
  {
    name: 'Adjustable Dumbbell Set',
    description: 'Pair of adjustable dumbbells ranging from 5 to 52.5 lbs per hand.',
    category: 'Sports',
    price: 349.99,
    stock: 7,
  },
  {
    name: 'Camping Tent 4-Person',
    description: 'Waterproof dome tent with easy setup, rainfly, and ventilation windows.',
    category: 'Sports',
    price: 129.99,
    stock: 11,
  },
  {
    name: 'Insulated Water Bottle 32oz',
    description: 'Double-wall stainless steel bottle keeps drinks cold for 24 hours.',
    category: 'Sports',
    price: 24.99,
    stock: 0,
  },
  {
    name: 'Resistance Bands Set',
    description: 'Five-level resistance band set with handles, door anchor, and carry bag.',
    category: 'Sports',
    price: 19.99,
    stock: 42,
  },
];

export function seedProducts(db: Database.Database): void {
  const insert = db.prepare(`
    INSERT INTO products (name, description, category, price, stock, createdAt)
    VALUES (@name, @description, @category, @price, @stock, datetime('now'))
  `);

  const insertMany = db.transaction((products: CreateProductInput[]) => {
    for (const product of products) {
      insert.run(product);
    }
  });

  insertMany(seedData);
}
