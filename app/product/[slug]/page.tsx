'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { productsAPI, cartAPI, wishlistAPI } from '@/lib/api';
import { Product, ProductVariant } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { formatPrice, calculateDiscountedPrice } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

export default function ProductDetailPage() {
    const { slug } = useParams();
    const router = useRouter();
    const [product, setProduct] = useState<Product | null>(null);
    const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(0);
    const [addingToCart, setAddingToCart] = useState(false);
    const [addingToWishlist, setAddingToWishlist] = useState(false);

    useEffect(() => {
        fetchProduct();
    }, [slug]);

    const fetchProduct = async () => {
        // Mock data for demo
        const mockProducts: Product[] = [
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

        try {
            setLoading(true);
            // Try fetching from API first, if fail use mock
            const response = await productsAPI.getBySlug(slug as string).catch(() => null);

            const data = response ? response.data : mockProducts.find(p => p.slug === slug);

            if (data) {
                setProduct(data);
                if (data.variants && data.variants.length > 0) {
                    setSelectedVariant(data.variants[0]);
                }
            }
        } catch (error) {
            console.error('Error fetching product:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToBag = async () => {
        if (!product || !selectedVariant) {
            alert('Please select a size');
            return;
        }

        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please login to add items to cart');
            router.push('/login');
            return;
        }

        const price = calculateDiscountedPrice(product.base_price, product.discount_percentage);

        setAddingToCart(true);
        try {
            await cartAPI.add({
                productId: product.id,
                productSlug: product.slug,
                name: product.name,
                price: price,
                image: selectedVariant.images?.[0] || '/hero-banner.png',
                quantity: quantity,
                size: selectedVariant.size,
                color: selectedVariant.color,
            });
            alert('Added to cart successfully!');
        } catch (error: any) {
            const errorMsg = error.response?.data?.message || 'Failed to add to cart';
            alert(errorMsg);
        } finally {
            setAddingToCart(false);
        }
    };

    const handleAddToWishlist = async () => {
        if (!product || !selectedVariant) {
            alert('Please select a size');
            return;
        }

        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please login to add items to wishlist');
            router.push('/login');
            return;
        }

        const price = calculateDiscountedPrice(product.base_price, product.discount_percentage);

        setAddingToWishlist(true);
        try {
            await wishlistAPI.add({
                productId: product.id,
                productSlug: product.slug,
                name: product.name,
                price: price,
                image: selectedVariant.images?.[0] || '/hero-banner.png',
                size: selectedVariant.size,
                color: selectedVariant.color,
            });
            alert('Added to wishlist successfully!');
        } catch (error: any) {
            const errorMsg = error.response?.data?.message || 'Failed to add to wishlist';
            alert(errorMsg);
        } finally {
            setAddingToWishlist(false);
        }
    };

    if (loading) {
        return <div className="container mx-auto px-4 py-24 text-center">Loading luxury details...</div>;
    }

    if (!product) {
        return <div className="container mx-auto px-4 py-24 text-center">Product not found.</div>;
    }

    const discountedPrice = calculateDiscountedPrice(product.base_price, product.discount_percentage);
    const images = selectedVariant?.images?.length ? selectedVariant.images : ['/hero-banner.png']; // Fallback to hero for demo

    return (
        <div className="bg-white min-h-screen py-12 lg:py-24">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-gray-50 shadow-sm">
                            <Image
                                src={images[activeImage]}
                                alt={product.name}
                                fill
                                className="object-cover transition-all duration-500"
                            />
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(idx)}
                                    className={`relative w-24 aspect-[4/5] border ${activeImage === idx ? 'border-amber-700' : 'border-transparent'} overflow-hidden rounded-sm`}
                                >
                                    <Image src={img} alt={`${product.name} view ${idx}`} fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="space-y-8">
                        <div className="space-y-2">
                            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">{product.name}</h1>
                            <div className="flex items-center gap-4">
                                <p className="text-2xl font-light text-amber-800">{formatPrice(discountedPrice)}</p>
                                {product.discount_percentage > 0 && (
                                    <p className="text-lg text-gray-400 line-through">{formatPrice(product.base_price)}</p>
                                )}
                            </div>
                        </div>

                        <div className="h-px bg-gray-100 w-full"></div>

                        <p className="text-gray-600 leading-relaxed text-lg font-light">
                            {product.description || "Experimental luxury pieces designed for the modern avant-garde wardrobe. Crafted from the finest textiles sourced globally."}
                        </p>

                        {/* Variant Selectors */}
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Select Size</h3>
                                <div className="flex flex-wrap gap-3">
                                    {product.variants.map((variant) => (
                                        <button
                                            key={variant.id}
                                            onClick={() => setSelectedVariant(variant)}
                                            className={`h-12 w-16 flex items-center justify-center border transition-all ${selectedVariant?.id === variant.id
                                                ? 'border-black bg-black text-white'
                                                : 'border-gray-200 hover:border-black'
                                                }`}
                                        >
                                            {variant.size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center gap-8">
                                <div>
                                    <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Quantity</h3>
                                    <div className="flex items-center border border-gray-200 rounded-sm">
                                        <button
                                            onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                            className="px-4 py-2 hover:bg-gray-50"
                                        >-</button>
                                        <span className="px-4">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(q => q + 1)}
                                            className="px-4 py-2 hover:bg-gray-50"
                                        >+</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button 
                                variant="luxury" 
                                size="lg" 
                                className="flex-1"
                                onClick={handleAddToBag}
                                disabled={addingToCart || !selectedVariant}
                            >
                                {addingToCart ? 'Adding...' : 'Add to Bag'}
                            </Button>
                            <Button 
                                variant="outline" 
                                size="lg" 
                                className="flex-1"
                                onClick={handleAddToWishlist}
                                disabled={addingToWishlist || !selectedVariant}
                            >
                                {addingToWishlist ? 'Adding...' : 'Add to Wishlist'}
                            </Button>
                        </div>

                        {/* Details Accordion (Simplified) */}
                        <div className="space-y-6 pt-10">
                            <div className="space-y-2">
                                <h4 className="font-semibold text-sm uppercase tracking-wider">Fabric & Care</h4>
                                <p className="text-gray-500 text-sm">{product.fabric_details || "Dry clean only. 100% Premium Egyptian Cotton."}</p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-semibold text-sm uppercase tracking-wider">Shipping</h4>
                                <p className="text-gray-500 text-sm">Complimentary luxury packaging and express shipping on all orders over ₹5,000.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
