'use client';

import { useEffect, useMemo, useState } from 'react';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { cartAPI } from '@/lib/api';

interface CartApiItem {
    id: string;
    productId: string;
    productName: string;
    slug: string;
    image: string;
    size: string;
    color: string;
    unitPrice: number;
    quantity: number;
}

export default function CartPage() {
    const [cartItems, setCartItems] = useState<CartApiItem[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {
        try {
            const response = await cartAPI.get();
            setCartItems(response.data.items || []);
        } catch {
            setCartItems([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const updateQuantity = async (id: string, quantity: number) => {
        if (quantity < 1) {
            return;
        }

        try {
            await cartAPI.update(id, { quantity });
            setCartItems((previous) =>
                previous.map((item) => (item.id === id ? { ...item, quantity } : item))
            );
        } catch {
            // ignore
        }
    };

    const removeItem = async (id: string) => {
        try {
            await cartAPI.remove(id);
            setCartItems((previous) => previous.filter((item) => item.id !== id));
        } catch {
            // ignore
        }
    };

    const subtotal = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
    }, [cartItems]);

    const shipping = subtotal > 1000 ? 0 : 100;
    const tax = subtotal * 0.18;
    const total = subtotal + shipping + tax;

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <p className="text-gray-600">Loading cart...</p>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h1 className="text-4xl font-bold mb-4">Your Cart is Empty</h1>
                <p className="text-gray-600 mb-8">Add some products to get started</p>
                <Link href="/shop">
                    <Button variant="luxury">Continue Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {cartItems.map((item) => (
                        <Card key={item.id}>
                            <CardContent className="p-4">
                                <div className="flex gap-4">
                                    <div className="relative w-24 h-24 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                                        <Image src={item.image} alt={item.productName} fill className="object-cover" />
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="font-semibold mb-1">{item.productName}</h3>
                                        <p className="text-sm text-gray-600 mb-2">
                                            {item.size} / {item.color}
                                        </p>
                                        <p className="font-bold">{formatPrice(item.unitPrice)}</p>
                                    </div>

                                    <div className="flex flex-col items-end justify-between">
                                        <button onClick={() => removeItem(item.id)} className="text-red-600 hover:text-red-800">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>

                                        <div className="flex items-center gap-2 border border-gray-300 rounded-md">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 hover:bg-gray-100">
                                                -
                                            </button>
                                            <span className="px-3 py-1 min-w-[40px] text-center">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 hover:bg-gray-100">
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="lg:col-span-1">
                    <Card className="sticky top-24">
                        <CardContent className="p-6">
                            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>{formatPrice(subtotal)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Tax (18%)</span>
                                    <span>{formatPrice(tax)}</span>
                                </div>
                                <div className="border-t pt-3">
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total</span>
                                        <span>{formatPrice(total)}</span>
                                    </div>
                                </div>
                            </div>

                            <Link href="/payment">
                                <Button variant="luxury" className="w-full mb-3">
                                    Proceed to Payment
                                </Button>
                            </Link>

                            <Link href="/shop">
                                <Button variant="outline" className="w-full">Continue Shopping</Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
