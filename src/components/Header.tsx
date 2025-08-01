import React, { useState } from 'react';
import { Search, ShoppingCart, User, Menu, MapPin } from 'lucide-react';
import { categories } from '../data/products';
import { User as UserType } from '../types';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  cartItemsCount: number;
  user: UserType | null;
  onAuthClick: () => void;
  onCartClick: () => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  cartItemsCount,
  user,
  onAuthClick,
  onCartClick,
  selectedCategory,
  onCategoryChange
}) => {
  const [showCategories, setShowCategories] = useState(false);

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      {/* Top Bar */}
      <div className="bg-slate-800 py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              <span>Deliver to New York 10001</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span>Customer Service</span>
            <span>Today's Deals</span>
            <span>Gift Cards</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-orange-400 mr-8">ShopZone</h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="flex">
              <div className="relative">
                <button
                  onClick={() => setShowCategories(!showCategories)}
                  className="bg-gray-200 text-gray-700 px-3 py-2 rounded-l-md border border-gray-300 hover:bg-gray-300 transition-colors"
                >
                  All
                </button>
                {showCategories && (
                  <div className="absolute top-full left-0 bg-white border border-gray-300 rounded-md shadow-lg z-10 w-48">
                    <button
                      onClick={() => {
                        onCategoryChange('');
                        setShowCategories(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      All Categories
                    </button>
                    {categories.map(category => (
                      <button
                        key={category.id}
                        onClick={() => {
                          onCategoryChange(category.id);
                          setShowCategories(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 capitalize"
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-full px-4 py-2 text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-r-md transition-colors">
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-6">
            {/* User Account */}
            <button
              onClick={onAuthClick}
              className="flex flex-col items-center hover:text-orange-400 transition-colors"
            >
              <User className="w-6 h-6" />
              <span className="text-xs">
                {user ? `Hello, ${user.name}` : 'Sign In'}
              </span>
            </button>

            {/* Cart */}
            <button
              onClick={onCartClick}
              className="flex items-center hover:text-orange-400 transition-colors relative"
            >
              <ShoppingCart className="w-6 h-6 mr-1" />
              <span className="text-sm">Cart</span>
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="bg-slate-800 py-2">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center space-x-6">
            <button className="flex items-center text-sm hover:text-orange-400 transition-colors">
              <Menu className="w-4 h-4 mr-1" />
              All
            </button>
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`text-sm hover:text-orange-400 transition-colors capitalize ${
                  selectedCategory === category.id ? 'text-orange-400' : ''
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;