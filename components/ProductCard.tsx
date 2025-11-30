import React from 'react';
import { Product } from '@/interface';
import Image from 'next/image';

// --- UTILITY COMPONENTS ---

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <div className="bg-white p-4 shadow-lg rounded-xl flex flex-col transition-all duration-300 hover:shadow-2xl h-full border border-gray-100">
    {/* Product Image */}
    <div className="h-48 w-full flex items-center justify-center p-4 bg-gray-50 rounded-lg mb-4">
      <Image
        src={product.image}
        alt={product.title}
        width={100}
        height={100}
        className="max-h-full max-w-full object-contain mix-blend-multiply"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.src = `https://placehold.co/150x150/f9fafb/374151?text=Image+Error`;
        }}
      />
    </div>

    {/* Product Details */}
    <div className="grow">
      <p className="text-xs text-indigo-600 font-semibold uppercase tracking-wider mb-1">
        {product.category}
      </p>
      <h3 className="text-lg font-bold text-gray-900 line-clamp-2 min-h-12">
        {product.title}
      </h3>
      <p className="text-sm text-gray-500 mt-2 line-clamp-3">
        {product.description}
      </p>
    </div>

    {/* Price & Rating */}
    <div className="mt-4 pt-4 border-t border-gray-100">
      <div className="flex justify-between items-center">
        <span className="text-2xl font-extrabold text-green-700">
          ${product.price.toFixed(2)}
        </span>
        <div className="flex items-center text-sm text-yellow-500">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.62-.921 1.92 0l1.248 3.844a1 1 0 00.95.691h4.067c.969 0 1.371 1.24.588 1.81l-3.28 2.384a1 1 0 00-.364 1.118l1.248 3.844c.3.921-.755 1.688-1.54 1.118l-3.28-2.384a1 1 0 00-1.176 0l-3.28 2.384c-.784.57-1.838-.197-1.539-1.118l1.248-3.844a1 1 0 00-.364-1.118L2.052 9.272c-.783-.57-.381-1.81.588-1.81h4.067a1 1 0 00.95-.691l1.248-3.844z" />
          </svg>
          <span className="font-medium text-gray-700">
            {product.rating.rate.toFixed(1)}
          </span>
          <span className="text-gray-400 ml-1">({product.rating.count})</span>
        </div>
      </div>
      <button className="mt-3 w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-200 shadow-md">
        Add to Cart
      </button>
    </div>
  </div>
);

export default ProductCard;