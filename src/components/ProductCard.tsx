import React, { useState } from 'react';
import { ShoppingCart, Plus } from 'lucide-react';
import { Product } from '../App';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    onAddToCart(product);
    setTimeout(() => setIsAdding(false), 500);
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-blue-100 overflow-hidden group">
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-white px-3 py-1 rounded-full shadow-md">
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">${product.price.toFixed(2)}</span>
        </div>
      </div>
      <div className="p-4">
        <h4 className="text-gray-900 mb-1">{product.name}</h4>
        <p className="text-gray-500 mb-4">{product.description}</p>
        <button
          onClick={handleAddToCart}
          className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all duration-300 ${
            isAdding
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-95'
              : 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 hover:from-blue-600 hover:to-indigo-600 hover:text-white hover:shadow-lg'
          }`}
        >
          {isAdding ? (
            <>
              <Plus className="w-5 h-5" />
              Added to Cart!
            </>
          ) : (
            <>
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}