'use client';

import { useState, useEffect } from 'react';
import { wishlistAPI, cartAPI } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface WishlistItem {
    _id: string;
    productId: string;
    productSlug: string;
    name: string;
    price: number;
    image?: string;
    size?: string;
    color?: string;
}

interface Wishlist {
    _id: string;
    userId: string;
    items: WishlistItem[];
}

export default function WishlistPage() {
    const [wishlist, setWishlist] = useState<Wishlist | null>(null);
    const [loading, setLoading] = useState(true);
    const [addingToCart, setAddingToCart] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        fetchWishlist();
    }, []);

    const fetchWishlist = async () => {
        try {
            const response = await wishlistAPI.get();
            setWishlist(response.data.wishlist);
        } catch (error) {
            console.error('Error fetching wishlist:', error);
        } finally {
            setLoading(false);
        }
    };

    const removeItem = async (itemId: string) => {
        try {
            await wishlistAPI.removeItem(itemId);
            fetchWishlist();
        } catch (error) {
            console.error('Error removing item:', error);
        }
    };

    const addToCart = async (item: WishlistItem) => {
        try {
            setAddingToCart(item._id);
            await cartAPI.add({
                productId: item.productId,
                productSlug: item.productSlug,
                name: item.name,
                price: item.price,
                image: item.image,
                quantity: 1,
                size: item.size,
                color: item.color,
            });
            alert('Item added to cart!');
        } catch (error: any) {
            console.error('Error adding to cart:', error);
            if (error.response?.status === 401) {
                router.push('/login');
            } else {
                alert('Failed to add item to cart');
            }
        } finally {
            setAddingToCart(null);
        }
    };

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-12">
                <div className="animate-pulse space-y-4">
                    <div className="h-8 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-64 bg-gray-200 rounded"></div>
                </div>
            </div>
        );
    }

    if (!wishlist || wishlist.items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h1 className="text-4xl font-bold mb-4">Your Wishlist is Empty</h1>
                <p className="text-gray-600 mb-8">Save your favorite products to see them here</p>
                <Link href="/shop">
                    <Button>Continue Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8">My Wishlist</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlist.items.map((item) => (
                    <Card key={item._id} className="overflow-hidden">
                        <div className="relative h-64 bg-gray-100">
                            {item.image && (
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                />
                            )}
                            <button
                                onClick={() => removeItem(item._id)}
                                className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors"
                            >
                                <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <CardContent className="p-4">
                            <Link href={`/product/${item.productSlug}`}>
                                <h3 className="font-semibold mb-2 hover:text-amber-700 transition-colors">
                                    {item.name}
                                </h3>
                            </Link>
                            <div className="text-sm text-gray-600 mb-3">
                                {item.size && `Size: ${item.size}`} {item.color && `/ ${item.color}`}
                            </div>
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-xl font-bold">${item.price.toFixed(2)}</p>
                            </div>
                            <Button
                                onClick={() => addToCart(item)}
                                disabled={addingToCart === item._id}
                                className="w-full"
                            >
                                {addingToCart === item._id ? 'Adding...' : 'Add to Cart'}
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
