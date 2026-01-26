'use client';

import { useState, useEffect } from 'react';
import ProductCard from '@/components/product/product-card';
import { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';

export default function ShopPage() {
    // Mock Data for Demo
    const products: Product[] = [
        {
            id: "1",
            name: "The Gentleman's Blazer",
            slug: "gentlemans-blazer",
            description: "A masterclass in tailoring. Crafted from Italian Super 150s wool, this navy blazer features a modern silhouette with a structured shoulder and hand-finished stitching.",
            base_price: 45000,
            discount_percentage: 0,
            is_active: true,
            created_at: new Date().toISOString(),
            variants: [
                { id: 101, product_id: "1", sku: "BLZ-NVY-40", size: "40", color: "Navy", stock_quantity: 5, images: ["/mens-collection.png"] },
                { id: 102, product_id: "1", sku: "BLZ-NVY-42", size: "42", color: "Navy", stock_quantity: 3, images: ["/mens-collection.png"] }
            ]
        },
        {
            id: "2",
            name: "Ethereal Silk Gown",
            slug: "ethereal-silk-gown",
            description: "Fluid elegance for the evening. This floor-length gown is cut from heavy-weight crepe de chine silk in a timeless cream hue, designed to drape effortlessly.",
            base_price: 32000,
            discount_percentage: 0,
            is_active: true,
            created_at: new Date().toISOString(),
            variants: [
                { id: 201, product_id: "2", sku: "DRS-CRM-S", size: "S", color: "Cream", stock_quantity: 2, images: ["/womens-collection.png"] },
                { id: 202, product_id: "2", sku: "DRS-CRM-M", size: "M", color: "Cream", stock_quantity: 4, images: ["/womens-collection.png"] }
            ]
        },
        {
            id: "3",
            name: "Heritage Leather Tote",
            slug: "heritage-leather-tote",
            description: "Function meets heritage. Hand-stitched from full-grain vegetable-tanned leather that will develop a unique patina over time.",
            base_price: 18500,
            discount_percentage: 0,
            is_active: true,
            created_at: new Date().toISOString(),
            variants: [
                { id: 301, product_id: "3", sku: "ACC-BAG-BRN", size: "OS", color: "Brown", stock_quantity: 8, images: ["/accessories-collection.png"] }
            ]
        },
        {
            id: "4",
            name: "Riviera Linen Suit",
            slug: "riviera-linen-suit",
            description: "The ultimate summer essential. Unlined and unstructured for maximum breathability, made from Irish linen.",
            base_price: 52000,
            discount_percentage: 10,
            is_active: true,
            created_at: new Date().toISOString(),
            variants: [
                { id: 401, product_id: "4", sku: "SUI-LIN-WHT", size: "40", color: "White", stock_quantity: 6, images: ["/lookbook-summer.png"] }
            ]
        },
        {
            id: "5",
            name: "Midnight Cashmere Coat",
            slug: "midnight-cashmere-coat",
            description: "Wrap yourself in luxury. A double-faced cashmere blend coat intended for the coldest urban nights.",
            base_price: 85000,
            discount_percentage: 0,
            is_active: true,
            created_at: new Date().toISOString(),
            variants: [
                { id: 501, product_id: "5", sku: "COT-BLK-M", size: "M", color: "Black", stock_quantity: 2, images: ["/lookbook-winter.png"] }
            ]
        }
    ];

    const [loading, setLoading] = useState(false); // Set directly to false for demo
    const [filters, setFilters] = useState({
        category: '',
        minPrice: '',
        maxPrice: '',
        search: '',
    });

    // Filter logic for demo
    const filteredProducts = products.filter(product => {
        if (filters.search && !product.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
        return true;
    });

    /*
      useEffect(() => {
        fetchProducts();
      }, [filters]);
    
      const fetchProducts = async () => {
        try {
          setLoading(true);
          const response = await productsAPI.getAll(filters);
          setProducts(response.data);
        } catch (error) {
          console.error('Error fetching products:', error);
        } finally {
          setLoading(false);
        }
      };
    */

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8">Shop All Products</h1>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Filters Sidebar */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 space-y-6">
                        <div>
                            <h3 className="font-semibold mb-4">Filters</h3>

                            {/* Search */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">Search</label>
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                                    value={filters.search}
                                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                                />
                            </div>

                            {/* Price Range */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">Price Range</label>
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        placeholder="Min"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                                        value={filters.minPrice}
                                        onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                                    />
                                    <input
                                        type="number"
                                        placeholder="Max"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                                        value={filters.maxPrice}
                                        onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                                    />
                                </div>
                            </div>

                            <Button
                                variant="outline"
                                className="w-full"
                                onClick={() => setFilters({ category: '', minPrice: '', maxPrice: '', search: '' })}
                            >
                                Clear Filters
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="lg:col-span-3">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="h-96 bg-gray-200 animate-pulse rounded-lg"></div>
                            ))}
                        </div>
                    ) : filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-gray-500 text-lg">No products found</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
