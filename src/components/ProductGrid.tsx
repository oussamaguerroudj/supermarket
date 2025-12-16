import React from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../App';

interface ProductGridProps {
  products: Product[];
  selectedCategory: string | null;
  onAddToCart: (product: Product) => void;
}

export function ProductGrid({ products, selectedCategory, onAddToCart }: ProductGridProps) {
  const filteredProducts = selectedCategory
    ? products.filter(product => product.category === selectedCategory)
    : products;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-6">
        <h3 className="text-blue-900">
          {selectedCategory ? 'Filtered Products' : 'Featured Products'}
        </h3>
        <p className="text-gray-600 mt-1">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} available
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}