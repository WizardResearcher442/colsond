import { Product, Category } from '../types';

export const categories: Category[] = [
  { id: 'electronics', name: 'Electronics', icon: 'Smartphone' },
  { id: 'clothing', name: 'Clothing', icon: 'Shirt' },
  { id: 'home', name: 'Home & Garden', icon: 'Home' },
  { id: 'books', name: 'Books', icon: 'Book' },
  { id: 'sports', name: 'Sports', icon: 'Dumbbell' },
  { id: 'beauty', name: 'Beauty', icon: 'Sparkles' },
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Bluetooth Headphones',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'electronics',
    rating: 4.5,
    reviews: 1247,
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    inStock: true,
    discount: 20
  },
  {
    id: 2,
    name: 'Smart Fitness Watch',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'electronics',
    rating: 4.3,
    reviews: 892,
    description: 'Advanced fitness tracking with heart rate monitor, GPS, and smartphone integration.',
    inStock: true,
    discount: 20
  },
  {
    id: 3,
    name: 'Premium Cotton T-Shirt',
    price: 24.99,
    image: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'clothing',
    rating: 4.2,
    reviews: 567,
    description: 'Comfortable, breathable cotton t-shirt available in multiple colors and sizes.',
    inStock: true
  },
  {
    id: 4,
    name: 'Ergonomic Office Chair',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.pexels.com/photos/447592/pexels-photo-447592.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'home',
    rating: 4.6,
    reviews: 234,
    description: 'Professional office chair with lumbar support and adjustable height.',
    inStock: true,
    discount: 25
  },
  {
    id: 5,
    name: 'Bestselling Novel Collection',
    price: 39.99,
    originalPrice: 59.99,
    image: 'https://images.pexels.com/photos/1130980/pexels-photo-1130980.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'books',
    rating: 4.8,
    reviews: 1456,
    description: 'Collection of top-rated novels from award-winning authors.',
    inStock: true,
    discount: 33
  },
  {
    id: 6,
    name: 'Professional Yoga Mat',
    price: 49.99,
    image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'sports',
    rating: 4.4,
    reviews: 678,
    description: 'Non-slip yoga mat with extra cushioning for comfortable practice.',
    inStock: true
  },
  {
    id: 7,
    name: 'Luxury Skincare Set',
    price: 89.99,
    originalPrice: 120.00,
    image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'beauty',
    rating: 4.7,
    reviews: 345,
    description: 'Complete skincare routine with cleanser, serum, and moisturizer.',
    inStock: true,
    discount: 25
  },
  {
    id: 8,
    name: '4K Wireless Security Camera',
    price: 159.99,
    originalPrice: 199.99,
    image: 'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'electronics',
    rating: 4.1,
    reviews: 423,
    description: 'Smart security camera with 4K resolution, night vision, and mobile app control.',
    inStock: true,
    discount: 20
  },
  {
    id: 9,
    name: 'Designer Denim Jacket',
    price: 79.99,
    image: 'https://images.pexels.com/photos/1036621/pexels-photo-1036621.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'clothing',
    rating: 4.3,
    reviews: 234,
    description: 'Classic denim jacket with modern fit and premium quality construction.',
    inStock: false
  },
  {
    id: 10,
    name: 'Smart Home Speaker',
    price: 129.99,
    originalPrice: 149.99,
    image: 'https://images.pexels.com/photos/4790267/pexels-photo-4790267.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'electronics',
    rating: 4.5,
    reviews: 876,
    description: 'Voice-controlled smart speaker with premium sound quality and home automation features.',
    inStock: true,
    discount: 13
  },
  {
    id: 11,
    name: 'Indoor Plant Collection',
    price: 34.99,
    image: 'https://images.pexels.com/photos/1125728/pexels-photo-1125728.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'home',
    rating: 4.6,
    reviews: 189,
    description: 'Set of three low-maintenance indoor plants perfect for home decoration.',
    inStock: true
  },
  {
    id: 12,
    name: 'Professional Workout Equipment',
    price: 149.99,
    originalPrice: 199.99,
    image: 'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'sports',
    rating: 4.4,
    reviews: 512,
    description: 'Complete home gym set with resistance bands, weights, and exercise guide.',
    inStock: true,
    discount: 25
  }
];