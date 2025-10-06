'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useQuery, useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Product, Review } from '@/lib/types';
import { useCartStore, useAuthStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem } = useCartStore();
  const { user } = useAuthStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(5);

  const { data: product } = useQuery({
    queryKey: ['product', params.id],
    queryFn: async () => {
      const { data } = await api.get<Product>(`/products/${params.id}`);
      return data;
    },
  });

  const { data: reviews, refetch: refetchReviews } = useQuery({
    queryKey: ['reviews', params.id],
    queryFn: async () => {
      const { data } = await api.get<Review[]>(`/reviews/product/${params.id}`);
      return data;
    },
  });

  const addReviewMutation = useMutation({
    mutationFn: async (reviewData: { product: string; rating: number; comment: string }) => {
      const { data } = await api.post('/reviews', reviewData);
      return data;
    },
    onSuccess: () => {
      refetchReviews();
      setReviewText('');
      setRating(5);
    },
  });

  const handleAddToCart = () => {
    if (!product) return;
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }

    addItem({
      productId: product._id,
      productName: product.name,
      productImage: product.images[0],
      size: selectedSize,
      color: selectedColor,
      quantity,
      price: product.price,
    });

    router.push('/cart');
  };

  const handleSubmitReview = () => {
    if (!user) {
      router.push('/auth/login');
      return;
    }

    addReviewMutation.mutate({
      product: params.id as string,
      rating,
      comment: reviewText,
    });
  };

  if (!product) {
    return <div className="max-w-7xl mx-auto px-4 py-12">Loading...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4"
          >
            <Image
              src={product.images[selectedImage] || '/placeholder.png'}
              alt={product.name}
              width={600}
              height={600}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((image, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`aspect-square bg-gray-100 rounded-lg overflow-hidden ${
                  selectedImage === i ? 'ring-2 ring-black' : ''
                }`}
              >
                <Image
                  src={image}
                  alt={`${product.name} ${i + 1}`}
                  width={150}
                  height={150}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{product.name}</h1>
            <p className="text-3xl font-bold">${product.price.toFixed(2)}</p>
          </div>

          {product.reviewCount > 0 && (
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.round(product.averageRating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-600">({product.reviewCount} reviews)</span>
            </div>
          )}

          <p className="text-gray-600">{product.description}</p>

          {/* Size Selector */}
          {product.sizes.length > 0 && (
            <div>
              <label className="block font-semibold mb-2">Size</label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-lg ${
                      selectedSize === size
                        ? 'bg-black text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selector */}
          {product.colors.length > 0 && (
            <div>
              <label className="block font-semibold mb-2">Color</label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border rounded-lg capitalize ${
                      selectedColor === color
                        ? 'bg-black text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <label className="block font-semibold mb-2">Quantity</label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border rounded-lg hover:bg-gray-100"
              >
                -
              </button>
              <span className="text-lg font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 border rounded-lg hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            disabled={product.totalStock === 0}
            className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {product.totalStock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Reviews</h2>

        {user && (
          <div className="mb-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="font-semibold mb-4">Write a Review</h3>
            <div className="flex items-center space-x-2 mb-4">
              <span>Rating:</span>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className={`w-8 h-8 ${
                      star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                    }`}
                  >
                    <svg viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Share your thoughts..."
              className="w-full p-3 border rounded-lg mb-4"
              rows={4}
            />
            <button
              onClick={handleSubmitReview}
              className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
            >
              Submit Review
            </button>
          </div>
        )}

        <div className="space-y-4">
          {reviews && reviews.length > 0 ? (
            reviews.map((review) => (
              <div key={review._id} className="p-6 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="font-semibold">
                      {review.user.firstName || 'Anonymous'}
                    </span>
                    <div className="flex mt-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-8">No reviews yet. Be the first!</p>
          )}
        </div>
      </div>
    </div>
  );
}
