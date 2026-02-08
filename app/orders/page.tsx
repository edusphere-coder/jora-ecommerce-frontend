'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { ordersAPI } from '@/lib/api';

interface OrderItem {
    productId: string;
    productSlug: string;
    name: string;
    price: number;
    quantity: number;
    size?: string;
    color?: string;
    image?: string;
}

interface Order {
    _id: string;
    orderNumber: string;
    items: OrderItem[];
    totalAmount: number;
    totalPrice: number;
    shippingCost: number;
    tax: number;
    status: string;
    createdAt: string;
    paymentMethod: string;
    shippingAddress?: {
        firstName: string;
        lastName: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    };
}

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await ordersAPI.getAll();
            setOrders(response.data.orders || []);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'confirmed':
                return 'bg-yellow-100 text-yellow-800';
            case 'shipped':
                return 'bg-blue-100 text-blue-800';
            case 'delivered':
                return 'bg-green-100 text-green-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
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

    if (orders.length === 0) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h1 className="text-4xl font-bold mb-4">My Orders</h1>
                <div className="max-w-md mx-auto">
                    <svg className="w-24 h-24 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <p className="text-gray-600 mb-8">You haven't placed any orders yet</p>
                    <Link href="/shop">
                        <Button>Start Shopping</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8">My Orders</h1>

            <div className="space-y-6">
                {orders.map((order) => (
                    <Card key={order._id}>
                        <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 pb-4 border-b">
                                <div>
                                    <h3 className="font-semibold text-lg mb-1">
                                        Order #{order.orderNumber}
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        Placed on {new Date(order.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                                <div className="mt-2 md:mt-0 flex flex-col items-start md:items-end gap-2">
                                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                    </span>
                                    <span className="text-xs text-gray-500">
                                        {order.paymentMethod.charAt(0).toUpperCase() + order.paymentMethod.slice(1)}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-4 mb-4">
                                {order.items.map((item, index) => (
                                    <div key={index} className="flex gap-4">
                                        <div className="relative w-20 h-20 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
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
                                            <Link href={`/product/${item.productSlug}`}>
                                                <h4 className="font-medium hover:text-amber-700 transition-colors">
                                                    {item.name}
                                                </h4>
                                            </Link>
                                            <p className="text-sm text-gray-600">
                                                {item.size && `Size: ${item.size}`} {item.color && `/ ${item.color}`}
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                Quantity: {item.quantity}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold">₹{item.price.toFixed(2)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-between items-end pt-4 border-t">
                                <div>
                                    {order.shippingAddress && (
                                        <div>
                                            <p className="text-sm font-medium mb-1">Shipping Address:</p>
                                            <p className="text-sm text-gray-600">
                                                {order.shippingAddress.city}, {order.shippingAddress.state}
                                            </p>
                                        </div>
                                    )}
                                </div>
                                <div className="text-right">
                                    <div className="text-sm text-gray-600 mb-2">
                                        <p>Subtotal: ₹{order.totalAmount.toFixed(2)}</p>
                                        <p>Shipping: {order.shippingCost === 0 ? 'FREE' : `₹${order.shippingCost.toFixed(2)}`}</p>
                                        <p>Tax: ₹{order.tax.toFixed(2)}</p>
                                    </div>
                                    <p className="text-lg font-bold">Total: ₹{order.totalPrice.toFixed(2)}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
