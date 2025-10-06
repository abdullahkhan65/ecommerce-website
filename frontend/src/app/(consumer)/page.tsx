'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import ProductCard from '@/components/consumer/ProductCard';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Product } from '@/lib/types';

export default function HomePage() {
  const { data: products } = useQuery({
    queryKey: ['products', 'featured'],
    queryFn: async () => {
      const { data } = await api.get<Product[]>('/products?limit=8');
      return data;
    },
  });

  return (
    <div className="bg-neutral-50">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center bg-neutral-100 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center z-10 px-4 max-w-4xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-8xl font-light tracking-tight text-primary mb-8 leading-[0.95]"
          >
            Conscious Fashion
            <br />
            <span className="text-neutral-600">For Tomorrow</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg md:text-xl mb-12 max-w-2xl mx-auto text-neutral-600 font-light tracking-wide"
          >
            Sustainable materials. Timeless design. Made for the planet.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/products"
              className="inline-block bg-black text-white px-12 py-4 text-sm font-medium tracking-widest uppercase hover:bg-neutral-800 transition-colors duration-300"
            >
              Explore Collection
            </Link>
          </motion.div>
        </motion.div>

        {/* Minimalist Background Element */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        >
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-neutral-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-neutral-300/20 rounded-full blur-3xl" />
        </motion.div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex justify-between items-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-primary">New Arrivals</h2>
          <Link href="/products" className="text-sm tracking-widest uppercase text-neutral-600 hover:text-primary transition-colors">
            View All
          </Link>
        </div>

        {products && products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-neutral-400">
            <p className="text-sm tracking-wide">No products yet. Add some from the admin panel!</p>
          </div>
        )}
      </section>

      {/* Mission Section */}
      <section className="bg-white py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6">Our Mission</h2>
          <p className="text-lg text-neutral-600 font-light leading-relaxed">
            We believe fashion should work for people and planet. Every piece is crafted with
            sustainable materials and ethical practices, creating timeless designs that last.
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-16">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {['Essentials', 'Outerwear', 'Bottoms', 'Accessories'].map((category, i) => (
            <Link
              key={category}
              href={`/products?category=${category.toLowerCase()}`}
              className="group"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative h-80 bg-neutral-100 flex items-center justify-center overflow-hidden group-hover:bg-neutral-200 transition-colors duration-500"
              >
                <span className="text-2xl font-light tracking-widest uppercase text-primary z-10">{category}</span>
                <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/5 transition-colors duration-500" />
              </motion.div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
