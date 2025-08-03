// src/components/ProductCard.tsx
"use client";

import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border">
      <h3 className="text-xl font-semibold mb-3">{product.name}</h3>
      <p className="text-gray-600 mb-4">{product.description}</p>

      <div className="mb-4">
        <span className="text-3xl font-bold text-gray-900">
          ${product.price}
        </span>
        <span className="text-gray-500">/month</span>
      </div>

      <ul className="mb-6 space-y-2">
        {product.features.map((feature, index) => (
          <li key={index} className="flex items-center">
            <svg
              className="w-4 h-4 text-green-500 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      <button
        onClick={() => onAddToCart(product)}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
      >
        Add to Cart
      </button>
    </div>
  );
}
