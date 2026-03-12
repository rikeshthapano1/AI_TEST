import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import { motion } from 'framer-motion';
import { Filter, ChevronDown } from 'lucide-react';

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    
    if (categoryFilter) {
      result = result.filter(p => p.category === categoryFilter);
    }
    
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // featured - keep original order
        break;
    }
    
    return result;
  }, [categoryFilter, sortBy]);

  const setCategory = (category: string | null) => {
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          {categoryFilter ? categoryFilter : 'All Products'}
        </h1>
        <p className="mt-4 text-gray-500 max-w-xl">
          Discover our complete collection of premium products, designed with meticulous attention to detail and crafted to last.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="md:hidden mb-4">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center justify-between w-full px-4 py-3 bg-gray-50 border border-gray-200 text-sm font-medium"
            >
              <span className="flex items-center"><Filter className="w-4 h-4 mr-2" /> Filters</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div className={`space-y-8 ${isFilterOpen ? 'block' : 'hidden'} md:block`}>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Categories</h3>
              <ul className="space-y-3">
                <li>
                  <button 
                    onClick={() => setCategory(null)}
                    className={`text-sm ${!categoryFilter ? 'font-semibold text-black' : 'text-gray-500 hover:text-black'}`}
                  >
                    All Products
                  </button>
                </li>
                {categories.map(category => (
                  <li key={category}>
                    <button 
                      onClick={() => setCategory(category)}
                      className={`text-sm ${categoryFilter === category ? 'font-semibold text-black' : 'text-gray-500 hover:text-black'}`}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="pt-8 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Sort By</h3>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 bg-white text-sm focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name-asc">Alphabetical: A-Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-6">
            <p className="text-sm text-gray-500">Showing {filteredProducts.length} results</p>
          </div>
          
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 border border-dashed border-gray-300">
              <p className="text-gray-500">No products found matching your criteria.</p>
              <button 
                onClick={() => setCategory(null)}
                className="mt-4 text-sm font-medium text-black underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {filteredProducts.map((product, index) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="group"
                >
                  <Link to={`/products/${product.id}`} className="block">
                    <div className="relative aspect-square overflow-hidden bg-gray-100 mb-4">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">{product.name}</h3>
                        <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">${product.price.toFixed(2)}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
