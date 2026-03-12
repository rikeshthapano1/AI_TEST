import type { Product } from '../context/CartContext';

export const products: Product[] = [
  {
    id: '1',
    name: 'Minimalist Luxury Watch',
    price: 299.99,
    description: 'A sleek, minimalist watch featuring a premium leather strap and a scratch-resistant sapphire crystal face. Perfect for both casual and formal occasions.',
    image: '/images/product-1.jpg',
    category: 'Accessories'
  },
  {
    id: '2',
    name: 'Classic White Sneakers',
    price: 129.50,
    description: 'Premium leather white sneakers. Handcrafted for ultimate comfort and durability. The versatile design pairs well with any outfit.',
    image: '/images/product-2.jpg',
    category: 'Footwear'
  },
  {
    id: '3',
    name: 'Vintage Leather Jacket',
    price: 349.00,
    description: 'Genuine full-grain leather jacket with a timeless vintage cut. Features heavy-duty zippers and a comfortable quilted lining.',
    image: '/images/product-3.jpg',
    category: 'Clothing'
  },
  {
    id: '4',
    name: 'Polarized Aviator Sunglasses',
    price: 159.00,
    description: 'Classic aviator style sunglasses with polarized lenses that provide 100% UV protection while reducing glare.',
    image: '/images/product-4.jpg',
    category: 'Accessories'
  },
  {
    id: '5',
    name: 'Urban Canvas Backpack',
    price: 89.99,
    description: 'Durable water-resistant canvas backpack with genuine leather accents. Includes a padded laptop sleeve and multiple organizational pockets.',
    image: '/images/product-5.jpg',
    category: 'Bags'
  },
  {
    id: '6',
    name: 'Modern Desk Lamp',
    price: 110.00,
    description: 'A stylish, adjustable desk lamp with integrated LED technology. Provides warm, flicker-free light ideal for reading or working.',
    image: '/images/product-6.jpg',
    category: 'Home'
  }
];

export const categories = Array.from(new Set(products.map(p => p.category)));
