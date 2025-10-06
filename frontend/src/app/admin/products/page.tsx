'use client';

import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Product } from '@/lib/types';
import Image from 'next/image';

export default function AdminProductsPage() {
  const queryClient = useQueryClient();

  const { data: products, isLoading } = useQuery({
    queryKey: ['admin-products'],
    queryFn: async () => {
      const { data } = await api.get<Product[]>('/products?limit=1000');
      return data;
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    },
  });

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteProductMutation.mutate(id);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-4xl font-bold">Your Products</h2>
        <Link
          href="/admin/products/new"
          className="px-8 py-4 bg-blue-500 text-white text-2xl rounded-xl hover:bg-blue-600 font-semibold"
        >
          + Add New Product
        </Link>
      </div>

      {isLoading ? (
        <div className="text-2xl text-center py-12">Loading...</div>
      ) : products && products.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white p-8 rounded-2xl shadow-lg border-4 border-gray-100 flex items-center gap-8"
            >
              <div className="w-32 h-32 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src={product.images[0] || '/placeholder.png'}
                  alt={product.name}
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-2">{product.name}</h3>
                <p className="text-2xl text-gray-600 mb-2 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center gap-6 text-xl">
                  <span className="font-bold text-green-600">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-gray-600">
                    Stock: {product.totalStock}
                  </span>
                  <span className="text-gray-600">
                    {product.reviewCount} reviews
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <Link
                  href={`/admin/products/${product._id}/edit`}
                  className="px-8 py-4 bg-blue-500 text-white text-xl rounded-xl hover:bg-blue-600 font-semibold"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(product._id, product.name)}
                  className="px-8 py-4 bg-red-500 text-white text-xl rounded-xl hover:bg-red-600 font-semibold"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border-4 border-gray-100">
          <p className="text-3xl text-gray-600 mb-8">
            You haven't added any products yet
          </p>
          <Link
            href="/admin/products/new"
            className="inline-block px-12 py-6 bg-blue-500 text-white text-2xl rounded-2xl hover:bg-blue-600 font-semibold"
          >
            + Add Your First Product
          </Link>
        </div>
      )}
    </div>
  );
}
