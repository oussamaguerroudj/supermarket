import React from 'react';
import { Apple, Milk, Beef, Croissant, Cookie, Coffee } from 'lucide-react';

interface CategoriesProps {
  selectedCategory: string | null;
  onCategorySelect: (category: string | null) => void;
}

const categories = [
  { id: 'fruits', name: 'Fruits & Vegetables', icon: Apple },
  { id: 'dairy', name: 'Dairy & Eggs', icon: Milk },
  { id: 'meat', name: 'Meat & Seafood', icon: Beef },
  { id: 'bakery', name: 'Bakery', icon: Croissant },
  { id: 'snacks', name: 'Snacks', icon: Cookie },
  { id: 'beverages', name: 'Beverages', icon: Coffee },
];

export function Categories({ selectedCategory, onCategorySelect }: CategoriesProps) {
  return (
    <div className="bg-white border-b-2 border-blue-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-blue-900">Shop by Category</h3>
          {selectedCategory && (
            <button
              onClick={() => onCategorySelect(null)}
              className="text-blue-600 hover:text-blue-700"
            >
              Clear Filter
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => onCategorySelect(isSelected ? null : category.id)}
                className={`flex flex-col items-center p-4 rounded-xl border-2 transition shadow-sm hover:shadow-md ${
                  isSelected
                    ? 'border-blue-600 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-md'
                    : 'border-blue-200 hover:border-blue-400 bg-white'
                }`}
              >
                <Icon className={`w-8 h-8 mb-2 ${isSelected ? 'text-blue-600' : 'text-gray-700'}`} />
                <span className={isSelected ? 'text-blue-600' : 'text-gray-700'}>
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}