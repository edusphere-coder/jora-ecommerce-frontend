'use client';

import { useState, useEffect } from 'react';
import { cartAPI } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';

interface CartItem {
    _id: string;
    productId: string;
    productSlug: string;
    name: string;
    price: number;
    image?: string;
    quantity: number;
    size?: string;
    color?: string;
}

interface Cart {
    _id: string;
    userId: string;
    items: CartItem[];
    totalAmount: number;
    totalItems: number;
}

export default function CartPage() {
    const [cart, setCart] = useState<Cart | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const response = await cartAPI.get();
            setCart(response.data.cart);
        } catch (error) {
            console.error('Error fetching cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateQuantity = async (itemId: string, quantity: number) => {
        try {
            await cartAPI.updateItem(itemId, { quantity });
            fetchCart();
        } catch (error) {
            console.error('Error updating cart:', error);
        }
    };

    const removeItem = async (itemId: string) => {
        try {
            await cartAPI.removeItem(itemId);
            fetchCart();
        } catch (error) {
            console.error('Error removing item:', error);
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

    if (!cart || cart.items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h1 className="text-4xl font-bold mb-4">Your Cart is Empty</h1>
                <p className="text-gray-600 mb-8">Add some products to get started</p>
                <Link href="/shop">
                    <Button>Continue Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {cart.items.map((item) => (
                        <Card key={item._id}>
                            <CardContent className="p-4">
                                <div className="flex gap-4">
                                    <div className="relative w-24 h-24 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                                        {item.image && (
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                            />
                                        )}
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="font-semibold mb-1">{item.name}</h3>
                                        <p className="text-sm text-gray-600 mb-2">
                                            {item.size && `Size: ${item.size}`} {item.color && `/ ${item.color}`}
                                        </p>
                                        <p className="font-bold">
                                            ${item.price.toFixed(2)}
                                        </p>
                                    </div>

                                    <div className="flex flex-col items-end justify-between">
                                        <button
                                            onClick={() => removeItem(item._id)}
                                            className="text-red-600 hover:text-red-800"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>

                                        <div className="flex items-center gap-2 border border-gray-300 rounded-md">
                                            <button
                                                onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))}
                                                className="px-3 py-1 hover:bg-gray-100"
                                            >
                                                -
                                            </button>
                                            <span className="px-3 py-1 min-w-[40px] text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                                className="px-3 py-1 hover:bg-gray-100"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <Card className="sticky top-24">
                        <CardContent className="p-6">
                            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>${cart.totalAmount.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span>{cart.totalAmount > 1000 ? 'FREE' : '$100.00'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Tax (18%)</span>
                                    <span>${(cart.totalAmount * 0.18).toFixed(2)}</span>
                                </div>
                                <div className="border-t pt-3">
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total</span>
                                        <span>
                                            ${(
                                                cart.totalAmount +
                                                (cart.totalAmount > 1000 ? 0 : 100) +
                                                (cart.totalAmount * 0.18)
                                            ).toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <Link href="/checkout">
                                <Button className="w-full mb-3">
                                    Proceed to Checkout
                                </Button>
                            </Link>

                            <Link href="/shop">
                                <Button variant="outline" className="w-full">
                                    Continue Shopping
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
