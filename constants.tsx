
import { Category, Product } from './types';

export const BDT_SYMBOL = '৳';

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Cotton Panjabi for Men - Maroon',
    nameBn: 'পুরুষদের জন্য সুতির পাঞ্জাবি - মেরুন',
    description: 'High quality comfortable cotton Panjabi for festive occasions. Handcrafted with traditional embroidery.',
    descriptionBn: 'উৎসবের অনুষ্ঠানের জন্য উচ্চ মানের আরামদায়ক সুতির পাঞ্জাবি। প্রথাগত সূচিকর্মের সাথে হাতে তৈরি।',
    price: 1250,
    category: Category.CLOTHING,
    images: [
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1598300188704-588e39b2f33c?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1598300188806-38d5e896f634?auto=format&fit=crop&q=80&w=400'
    ],
    stock: 50,
    rating: 4.8,
    reviews: 124,
    specs: [
      { label: 'Material', value: '100% Cotton' },
      { label: 'Color', value: 'Maroon' },
      { label: 'Style', value: 'Regular Fit' }
    ]
  },
  {
    id: '2',
    name: 'Smart Watch Series 8',
    nameBn: 'স্মার্ট ওয়াচ সিরিজ ৮',
    description: 'Premium smart watch with health tracking and high brightness display.',
    descriptionBn: 'স্বাস্থ্য ট্র্যাকিং এবং হাই ব্রাইটনেস ডিসপ্লে সহ প্রিমিয়াম স্মার্ট ওয়াচ।',
    price: 3500,
    category: Category.ELECTRONICS,
    images: [
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400'
    ],
    stock: 20,
    rating: 4.5,
    reviews: 89,
    specs: [
      { label: 'Battery', value: 'Up to 18 hours' },
      { label: 'Waterproof', value: 'Yes, WR50' }
    ]
  },
  {
    id: '3',
    name: 'Natural Honey 500g',
    nameBn: 'প্রাকৃতিক মধু ৫০০ গ্রাম',
    description: '100% pure organic honey collected from Sunderbans.',
    descriptionBn: 'সুন্দরবন থেকে সংগৃহীত ১০০% খাঁটি অর্গানিক মধু।',
    price: 650,
    category: Category.GROCERY,
    images: [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&q=80&w=400'
    ],
    stock: 100,
    rating: 4.9,
    reviews: 450
  },
  {
    id: '4',
    name: 'Bluetooth Earbuds Pro',
    nameBn: 'ব্লুটুথ ইয়ারবাডস প্রো',
    description: 'Noise cancelling earbuds with 24 hours battery life.',
    descriptionBn: '২৪ ঘন্টা ব্যাটারি লাইফ সহ নয়েজ ক্যানসেলিং ইয়ারবাডস।',
    price: 2200,
    category: Category.ELECTRONICS,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&q=80&w=400'
    ],
    stock: 15,
    rating: 4.2,
    reviews: 67
  },
  {
    id: '5',
    name: 'Floral Print Saree',
    nameBn: 'ফ্লোরাল প্রিন্ট শাড়ি',
    description: 'Elegant floral print georgette saree for women.',
    descriptionBn: 'নারীদের জন্য মার্জিত ফ্লোরাল প্রিন্ট জর্জেট শাড়ি।',
    price: 2800,
    category: Category.CLOTHING,
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1610030469613-2f085523425a?auto=format&fit=crop&q=80&w=400'
    ],
    stock: 30,
    rating: 4.7,
    reviews: 210
  }
];

export const CATEGORIES = Object.values(Category);
