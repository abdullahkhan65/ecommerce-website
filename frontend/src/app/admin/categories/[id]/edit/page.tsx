'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Category } from '@/lib/types';
import Link from 'next/link';

export default function EditCategoryPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
  });

  const { data: category, isLoading } = useQuery({
    queryKey: ['category', params.id],
    queryFn: async () => {
      const { data } = await api.get<Category>(`/categories/${params.id}`);
      return data;
    },
  });

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name,
        slug: category.slug,
        description: category.description || '',
      });
    }
  }, [category]);

  const updateCategoryMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      await api.patch(`/categories/${params.id}`, data);
    },
    onSuccess: () => {
      router.push('/admin/categories');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCategoryMutation.mutate(formData);
  };

  if (isLoading) {
    return <div className="text-2xl text-center py-12">Loading...</div>;
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <Link
          href="/admin/categories"
          className="text-blue-500 hover:text-blue-600 text-xl"
        >
          ← Back to Categories
        </Link>
        <h2 className="text-4xl font-bold mt-4">Edit Category</h2>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg border-4 border-gray-100">
        <div className="mb-6">
          <label className="block text-2xl font-semibold mb-2">
            Category Name *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-6 py-4 text-2xl border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
            placeholder="e.g., Electronics, Clothing, etc."
          />
        </div>

        <div className="mb-6">
          <label className="block text-2xl font-semibold mb-2">
            Slug *
          </label>
          <input
            type="text"
            required
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            className="w-full px-6 py-4 text-2xl border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
            placeholder="e.g., electronics, clothing"
          />
        </div>

        <div className="mb-6">
          <label className="block text-2xl font-semibold mb-2">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-6 py-4 text-2xl border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
            rows={4}
            placeholder="Describe this category..."
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={updateCategoryMutation.isPending}
            className="px-12 py-4 bg-blue-500 text-white text-2xl rounded-xl hover:bg-blue-600 font-semibold disabled:bg-gray-400"
          >
            {updateCategoryMutation.isPending ? 'Updating...' : 'Update Category'}
          </button>
          <Link
            href="/admin/categories"
            className="px-12 py-4 bg-gray-200 text-gray-700 text-2xl rounded-xl hover:bg-gray-300 font-semibold text-center"
          >
            Cancel
          </Link>
        </div>

        {updateCategoryMutation.isError && (
          <div className="mt-6 p-6 bg-red-50 border-2 border-red-200 rounded-xl">
            <p className="text-2xl text-red-600">
              Error updating category. Please try again.
            </p>
          </div>
        )}
      </form>
    </div>
  );
}
