'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export default function AdminDashboard() {
  const { data: products } = useQuery({
    queryKey: ['admin-products'],
    queryFn: async () => {
      const { data } = await api.get('/products?limit=1000');
      return data;
    },
  });

  const { data: orders } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: async () => {
      const { data } = await api.get('/orders');
      return data;
    },
  });

  return (
    <div>
      <h2 className="text-5xl font-bold mb-12">Welcome to Your Store</h2>

      {/* Large Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <Link
          href="/admin/products/new"
          className="block p-12 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-xl"
        >
          <div className="text-6xl mb-4">+</div>
          <h3 className="text-4xl font-bold mb-2">Add New Product</h3>
          <p className="text-2xl opacity-90">Click here to add a new item to your store</p>
        </Link>

        <Link
          href="/admin/categories/new"
          className="block p-12 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-3xl hover:from-purple-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-xl"
        >
          <div className="text-6xl mb-4">📁</div>
          <h3 className="text-4xl font-bold mb-2">Add Category</h3>
          <p className="text-2xl opacity-90">Create a new product category</p>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-10 rounded-2xl shadow-lg border-4 border-gray-100">
          <p className="text-2xl text-gray-600 mb-2">Total Products</p>
          <p className="text-6xl font-bold text-blue-600">
            {products?.length || 0}
          </p>
        </div>

        <div className="bg-white p-10 rounded-2xl shadow-lg border-4 border-gray-100">
          <p className="text-2xl text-gray-600 mb-2">Total Orders</p>
          <p className="text-6xl font-bold text-green-600">
            {orders?.length || 0}
          </p>
        </div>

        <div className="bg-white p-10 rounded-2xl shadow-lg border-4 border-gray-100">
          <p className="text-2xl text-gray-600 mb-2">Pending Orders</p>
          <p className="text-6xl font-bold text-orange-600">
            {orders?.filter((o: any) => o.status === 'pending').length || 0}
          </p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="mt-12 bg-blue-50 p-10 rounded-2xl border-4 border-blue-100">
        <h3 className="text-3xl font-bold mb-6">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/admin/products"
            className="block p-6 bg-white rounded-xl hover:bg-gray-50 border-2 border-gray-200"
          >
            <h4 className="text-2xl font-semibold mb-2">View All Products</h4>
            <p className="text-xl text-gray-600">Manage your product inventory</p>
          </Link>
          <Link
            href="/admin/orders"
            className="block p-6 bg-white rounded-xl hover:bg-gray-50 border-2 border-gray-200"
          >
            <h4 className="text-2xl font-semibold mb-2">View All Orders</h4>
            <p className="text-xl text-gray-600">Process customer orders</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
