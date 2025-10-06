'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Product } from '@/lib/types';
import ProductCard from '@/components/consumer/ProductCard';
import { useSearchParams } from 'next/navigation';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: '',
    maxPrice: '',
    sizes: [] as string[],
    colors: [] as string[],
    sort: '-createdAt',
  });

  const { data: products, isLoading } = useQuery({
    queryKey: ['products', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.minPrice) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
      if (filters.sort) params.append('sort', filters.sort);
      filters.sizes.forEach(size => params.append('sizes', size));
      filters.colors.forEach(color => params.append('colors', color));

      const { data } = await api.get<Product[]>(`/products?${params.toString()}`);
      return data;
    },
  });

  const toggleFilter = (type: 'sizes' | 'colors', value: string) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter(v => v !== value)
        : [...prev[type], value],
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold mb-8">Shop All Products</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:w-64 space-y-6">
          <div>
            <h3 className="font-semibold mb-3">Price Range</h3>
            <div className="space-y-2">
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice}
                onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Sizes</h3>
            <div className="flex flex-wrap gap-2">
              {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                <button
                  key={size}
                  onClick={() => toggleFilter('sizes', size)}
                  className={`px-3 py-1 border rounded-lg text-sm ${
                    filters.sizes.includes(size)
                      ? 'bg-black text-white'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Colors</h3>
            <div className="flex flex-wrap gap-2">
              {[
                { name: 'Black', value: 'black' },
                { name: 'White', value: 'white' },
                { name: 'Red', value: 'red' },
                { name: 'Blue', value: 'blue' },
                { name: 'Green', value: 'green' },
              ].map(({ name, value }) => (
                <button
                  key={value}
                  onClick={() => toggleFilter('colors', value)}
                  className={`px-3 py-1 border rounded-lg text-sm ${
                    filters.colors.includes(value)
                      ? 'bg-black text-white'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Sort By</h3>
            <select
              value={filters.sort}
              onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="-createdAt">Newest</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
              <option value="-averageRating">Highest Rated</option>
            </select>
          </div>

          <button
            onClick={() => setFilters({
              category: '',
              minPrice: '',
              maxPrice: '',
              sizes: [],
              colors: [],
              sort: '-createdAt',
            })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
          >
            Clear Filters
          </button>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[3/4] bg-gray-200 rounded-lg mb-3" />
                  <div className="h-4 bg-gray-200 rounded mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <>
              <div className="mb-4 text-gray-600">
                {products.length} product{products.length !== 1 ? 's' : ''} found
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p>No products found matching your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
