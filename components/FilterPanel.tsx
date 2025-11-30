import React from 'react'
import { Filters, SortType} from '@/interface';


const FilterPanel: React.FC<{
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  allCategories: string[];
}> = ({ filters, setFilters, allCategories }) => {
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters(prev => ({ ...prev, category: e.target.value }));
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters(prev => ({ ...prev, sort: e.target.value as SortType }));
  };

  return (
    <div className="lg:w-64 p-6 bg-white rounded-xl shadow-lg border border-gray-100 mb-6 lg:mb-0">
      <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
        Filters & Sorting
      </h2>

      {/* Category Filter */}
      <div className="mb-6">
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
          Category
        </label>
        <select
          id="category"
          value={filters.category}
          onChange={handleCategoryChange}
          className="w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
        >
          <option value="">All Categories</option>
          {allCategories.map(cat => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Price Sorting */}
      <div className="mb-6">
        <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-2">
          Sort By Price
        </label>
        <select
          id="sort"
          value={filters.sort}
          onChange={handleSortChange}
          className="w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
        >
          <option value="none">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      <button
        onClick={() => setFilters({ category: '', sort: 'none' })}
        className="w-full py-2 text-sm font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors duration-200"
      >
        Clear Filters
      </button>
    </div>
  );
};


export default FilterPanel;