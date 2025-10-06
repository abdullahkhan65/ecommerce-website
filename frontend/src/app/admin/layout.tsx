'use client';

import Link from 'next/link';
import { useAuthStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isAdmin, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!user || !isAdmin()) {
      router.push('/auth/login');
    }
  }, [user, isAdmin, router]);

  if (!user || !isAdmin()) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Large, Clear Header */}
      <header className="bg-white border-b-4 border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-4xl font-bold">Admin Panel</h1>
            <div className="flex items-center space-x-6">
              <Link
                href="/"
                className="text-2xl text-blue-600 hover:underline"
              >
                View Store
              </Link>
              <button
                onClick={logout}
                className="px-8 py-4 bg-red-500 text-white text-2xl rounded-xl hover:bg-red-600 font-semibold"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Large Navigation */}
      <nav className="bg-white border-b-4 border-gray-200">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex space-x-4 py-4">
            <Link
              href="/admin"
              className="px-8 py-4 text-2xl font-semibold hover:bg-blue-50 rounded-lg transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/admin/products"
              className="px-8 py-4 text-2xl font-semibold hover:bg-blue-50 rounded-lg transition-colors"
            >
              Products
            </Link>
            <Link
              href="/admin/categories"
              className="px-8 py-4 text-2xl font-semibold hover:bg-blue-50 rounded-lg transition-colors"
            >
              Categories
            </Link>
            <Link
              href="/admin/orders"
              className="px-8 py-4 text-2xl font-semibold hover:bg-blue-50 rounded-lg transition-colors"
            >
              Orders
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12">
        {children}
      </main>
    </div>
  );
}
