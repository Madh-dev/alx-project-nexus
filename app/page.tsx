'use client'
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Filters,Product } from '@/interface';
import { API_URL,PRODUCTS_PER_PAGE } from '@/constants';
import Pagination from '@/components/Pagination';
import FilterPanel from '@/components/FilterPanel';
import ProductCard from '@/components/ProductCard';


export default function HOME() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<Filters>({ category: '', sort: 'none' });
  const [currentPage, setCurrentPage] = useState(1);


  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch products. Status: ' + response.status);
      }
      const data: Product[] = await response.json();
      setAllProducts(data);
    } catch (err) {
      console.error(err);
      setError('Could not load product data. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Extract unique categories for the filter panel
  const allCategories = useMemo(() => {
    const categories = allProducts.map(p => p.category);
    return Array.from(new Set(categories));
  }, [allProducts]);

  // 2. Filtering and Sorting Logic
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...allProducts];

    // Apply Category Filter
    if (filters.category) {
      result = result.filter(p => p.category === filters.category);
    }

    // Apply Price Sorting
    switch (filters.sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      default:
        // Default sort (by ID/fetch order) is maintained if 'none' is selected
        break;
    }

    // Reset page to 1 whenever filters change to avoid empty page
    setCurrentPage(1);

    return result;
  }, [allProducts, filters]);

  // 3. Pagination Logic
  const totalPages = Math.ceil(filteredAndSortedProducts.length / PRODUCTS_PER_PAGE);
  
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const endIndex = startIndex + PRODUCTS_PER_PAGE;
    return filteredAndSortedProducts.slice(startIndex, endIndex);
  }, [filteredAndSortedProducts, currentPage]);

  const handlePageChange = useCallback((page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' }); 
    }
  }, [totalPages]);

 

  let content;

  if (loading) {
    content = (
      <div className="text-center p-12 col-span-1 lg:col-span-3">
        <svg className="animate-spin h-8 w-8 text-indigo-600 mx-auto mb-4" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="text-lg text-gray-600">Loading the product catalog...</p>
      </div>
    );
  } else if (error) {
    content = (
      <div className="text-center p-12 col-span-1 lg:col-span-3 bg-red-50 border border-red-300 rounded-xl">
        <p className="text-xl font-semibold text-red-600">Error:</p>
        <p className="text-red-500">{error}</p>
        <button onClick={fetchProducts} className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
          Retry Loading
        </button>
      </div>
    );
  } else if (paginatedProducts.length === 0 && filteredAndSortedProducts.length > 0) {
    // Should not happen with correct pagination logic, but good for error checking
    content = (
        <div className="text-center p-12 col-span-1 lg:col-span-3">
            <p className="text-xl font-semibold text-gray-700">Page out of bounds.</p>
            <button onClick={() => handlePageChange(1)} className="mt-4 text-indigo-600 hover:underline">Go to first page</button>
        </div>
    );
  } else if (filteredAndSortedProducts.length === 0) {
     content = (
        <div className="text-center p-12 col-span-1 lg:col-span-3 bg-yellow-50 border border-yellow-300 rounded-xl">
            <p className="text-xl font-semibold text-yellow-700">No Products Found</p>
            <p className="text-yellow-600 mt-2">Try adjusting your category filters or sorting options.</p>
            <button onClick={() => setFilters({ category: '', sort: 'none' })} className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors">
                Clear All Filters
            </button>
        </div>
    );
  } else {
    content = (
      <>
        {/* Product Grid - Responsive layout for different screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {paginatedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {/* Pagination Control */}
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-extrabold text-indigo-700 tracking-tight">
            Project Nexus Catalog
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Displaying {paginatedProducts.length} of {filteredAndSortedProducts.length} products
            {filters.category || filters.sort !== 'none' ? ' (Filtered)' : ''}
          </p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:flex lg:space-x-8">
          
          {/* 4. Responsive Design: Filter Panel (Sidebar on desktop, stacked on mobile) */}
          <FilterPanel
            filters={filters}
            setFilters={setFilters}
            allCategories={allCategories}
          />
          
          {/* Product List Container */}
          <div className="lg:flex-1">
            {content}
          </div>
        </div>
      </main>
      
      {/* Footer for professional feel */}
      <footer className="bg-gray-800 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Project Nexus E-Commerce. All rights reserved.</p>
          <p className="mt-1">Built by Aleem Abdulmuheez.</p>
        </div>
      </footer>
    </div>
  );
}