'use client';

import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Category } from '@/lib/types';

export default function AdminCategoriesPage() {
  const queryClient = useQueryClient();

  const { data: categories, isLoading } = useQuery({
    queryKey: ['admin-categories'],
    queryFn: async () => {
      const { data } = await api.get<Category[]>('/categories');
      return data;
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/categories/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-categories'] });
    },
  });

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteCategoryMutation.mutate(id);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-4xl font-bold">Categories</h2>
        <Link
          href="/admin/categories/new"
          className="px-8 py-4 bg-blue-500 text-white text-2xl rounded-xl hover:bg-blue-600 font-semibold"
        >
          + Add New Category
        </Link>
      </div>

      {isLoading ? (
        <div className="text-2xl text-center py-12">Loading...</div>
      ) : categories && categories.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {categories.map((category) => (
            <div
              key={category._id}
              className="bg-white p-8 rounded-2xl shadow-lg border-4 border-gray-100 flex items-center justify-between"
            >
              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-2">{category.name}</h3>
                {category.description && (
                  <p className="text-2xl text-gray-600 mb-2">
                    {category.description}
                  </p>
                )}
                <div className="flex items-center gap-6 text-xl">
                  <span className="text-gray-600">
                    Slug: {category.slug}
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <Link
                  href={`/admin/categories/${category._id}/edit`}
                  className="px-8 py-4 bg-blue-500 text-white text-xl rounded-xl hover:bg-blue-600 font-semibold"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(category._id, category.name)}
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
            You haven't added any categories yet
          </p>
          <Link
            href="/admin/categories/new"
            className="inline-block px-12 py-6 bg-blue-500 text-white text-2xl rounded-2xl hover:bg-blue-600 font-semibold"
          >
            + Add Your First Category
          </Link>
        </div>
      )}
    </div>
  );
}
