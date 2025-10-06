'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Category } from '@/lib/types';

export default function NewProductPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    images: [] as string[],
    sizes: [] as string[],
    colors: [] as string[],
    totalStock: '',
    tags: '',
  });

  const [uploadingImages, setUploadingImages] = useState(false);

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await api.get<Category[]>('/categories');
      return data;
    },
  });

  const createProductMutation = useMutation({
    mutationFn: async (productData: any) => {
      const { data } = await api.post('/products', productData);
      return data;
    },
    onSuccess: () => {
      router.push('/admin/products');
    },
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingImages(true);
    const formDataUpload = new FormData();

    Array.from(files).forEach((file) => {
      formDataUpload.append('files', file);
    });

    try {
      const { data } = await api.post('/upload/images', formDataUpload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setFormData({ ...formData, images: [...formData.images, ...data.urls] });
    } catch (error) {
      alert('Failed to upload images');
    } finally {
      setUploadingImages(false);
    }
  };

  const toggleSize = (size: string) => {
    setFormData({
      ...formData,
      sizes: formData.sizes.includes(size)
        ? formData.sizes.filter((s) => s !== size)
        : [...formData.sizes, size],
    });
  };

  const toggleColor = (color: string) => {
    setFormData({
      ...formData,
      colors: formData.colors.includes(color)
        ? formData.colors.filter((c) => c !== color)
        : [...formData.colors, color],
    });
  };

  const handleSubmit = () => {
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      totalStock: parseInt(formData.totalStock),
      tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
    };

    createProductMutation.mutate(productData);
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.name && formData.description && formData.price;
      case 2:
        return formData.images.length > 0;
      case 3:
        return formData.sizes.length > 0 && formData.colors.length > 0;
      case 4:
        return formData.totalStock && formData.category;
      default:
        return false;
    }
  };

  return (
    <div>
      {/* Large Progress Indicator */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold ${
                  s <= step
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {s}
              </div>
              {s < 4 && (
                <div
                  className={`flex-1 h-3 mx-4 rounded ${
                    s < step ? 'bg-blue-500' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xl font-semibold px-8">
          <span className={step === 1 ? 'text-blue-600' : ''}>Basic Info</span>
          <span className={step === 2 ? 'text-blue-600' : ''}>Images</span>
          <span className={step === 3 ? 'text-blue-600' : ''}>Variants</span>
          <span className={step === 4 ? 'text-blue-600' : ''}>Stock & Category</span>
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white p-12 rounded-3xl shadow-xl border-4 border-gray-100">
        {/* Step 1: Basic Information */}
        {step === 1 && (
          <div>
            <h2 className="text-4xl font-bold mb-8">Step 1: Basic Information</h2>
            <p className="text-2xl text-gray-600 mb-8">
              Enter the product name, description, and price
            </p>

            <div className="space-y-8">
              <div>
                <label className="block text-2xl font-semibold mb-4">
                  Product Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-6 py-6 text-2xl border-4 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none"
                  placeholder="e.g., Cotton T-Shirt"
                />
              </div>

              <div>
                <label className="block text-2xl font-semibold mb-4">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-6 py-6 text-2xl border-4 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none"
                  rows={6}
                  placeholder="Describe your product..."
                />
              </div>

              <div>
                <label className="block text-2xl font-semibold mb-4">
                  Price ($) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-6 py-6 text-2xl border-4 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none"
                  placeholder="29.99"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Images */}
        {step === 2 && (
          <div>
            <h2 className="text-4xl font-bold mb-8">Step 2: Product Images</h2>
            <p className="text-2xl text-gray-600 mb-8">
              Upload photos of your product (at least one)
            </p>

            <div className="mb-8">
              <label className="block w-full p-16 border-4 border-dashed border-gray-300 rounded-2xl text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={uploadingImages}
                />
                <div className="text-6xl mb-4">📸</div>
                <p className="text-3xl font-semibold mb-2">
                  {uploadingImages ? 'Uploading...' : 'Click to Upload Images'}
                </p>
                <p className="text-xl text-gray-600">
                  You can select multiple images at once
                </p>
              </label>
            </div>

            {formData.images.length > 0 && (
              <div className="grid grid-cols-3 gap-6">
                {formData.images.map((img, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden border-4 border-gray-200">
                    <img src={img} alt={`Product ${i + 1}`} className="w-full h-full object-cover" />
                    <button
                      onClick={() =>
                        setFormData({
                          ...formData,
                          images: formData.images.filter((_, idx) => idx !== i),
                        })
                      }
                      className="absolute top-4 right-4 w-12 h-12 bg-red-500 text-white rounded-full text-2xl hover:bg-red-600"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Step 3: Sizes and Colors */}
        {step === 3 && (
          <div>
            <h2 className="text-4xl font-bold mb-8">Step 3: Sizes and Colors</h2>
            <p className="text-2xl text-gray-600 mb-8">
              Select available sizes and colors for this product
            </p>

            <div className="mb-12">
              <label className="block text-2xl font-semibold mb-6">Available Sizes *</label>
              <div className="grid grid-cols-3 gap-6">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                  <button
                    key={size}
                    onClick={() => toggleSize(size)}
                    className={`px-8 py-8 text-3xl font-bold border-4 rounded-2xl transition-all ${
                      formData.sizes.includes(size)
                        ? 'bg-blue-500 text-white border-blue-600'
                        : 'bg-white border-gray-300 hover:border-blue-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-2xl font-semibold mb-6">Available Colors *</label>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { name: 'Black', value: 'black' },
                  { name: 'White', value: 'white' },
                  { name: 'Red', value: 'red' },
                  { name: 'Blue', value: 'blue' },
                  { name: 'Green', value: 'green' },
                  { name: 'Yellow', value: 'yellow' },
                ].map(({ name, value }) => (
                  <button
                    key={value}
                    onClick={() => toggleColor(value)}
                    className={`px-8 py-8 text-3xl font-bold border-4 rounded-2xl transition-all ${
                      formData.colors.includes(value)
                        ? 'bg-blue-500 text-white border-blue-600'
                        : 'bg-white border-gray-300 hover:border-blue-300'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Stock and Category */}
        {step === 4 && (
          <div>
            <h2 className="text-4xl font-bold mb-8">Step 4: Stock and Category</h2>
            <p className="text-2xl text-gray-600 mb-8">
              Final details about inventory and categorization
            </p>

            <div className="space-y-8">
              <div>
                <label className="block text-2xl font-semibold mb-4">
                  Total Stock Quantity *
                </label>
                <input
                  type="number"
                  value={formData.totalStock}
                  onChange={(e) =>
                    setFormData({ ...formData, totalStock: e.target.value })
                  }
                  className="w-full px-6 py-6 text-2xl border-4 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none"
                  placeholder="100"
                />
                <p className="text-xl text-gray-600 mt-3">
                  How many items do you have in stock?
                </p>
              </div>

              <div>
                <label className="block text-2xl font-semibold mb-4">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-6 py-6 text-2xl border-4 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none"
                >
                  <option value="">-- Select Category --</option>
                  {categories?.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <p className="text-xl text-gray-600 mt-3">
                  If you don't see your category, create one first
                </p>
              </div>

              <div>
                <label className="block text-2xl font-semibold mb-4">
                  Tags (optional)
                </label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="w-full px-6 py-6 text-2xl border-4 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none"
                  placeholder="summer, cotton, casual"
                />
                <p className="text-xl text-gray-600 mt-3">
                  Separate tags with commas
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-12 pt-8 border-t-4 border-gray-200">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="px-12 py-6 text-2xl font-bold bg-gray-200 rounded-2xl hover:bg-gray-300"
            >
              ← Previous
            </button>
          )}

          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={!canProceed()}
              className={`ml-auto px-12 py-6 text-2xl font-bold rounded-2xl ${
                canProceed()
                  ? 'bg-blue-500 text-white hover:bg-blue-600'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!canProceed() || createProductMutation.isPending}
              className={`ml-auto px-12 py-6 text-2xl font-bold rounded-2xl ${
                canProceed() && !createProductMutation.isPending
                  ? 'bg-green-500 text-white hover:bg-green-600'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {createProductMutation.isPending ? 'Creating...' : '✓ Create Product'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
