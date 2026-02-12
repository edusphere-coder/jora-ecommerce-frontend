'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';
import { ordersAPI } from '@/lib/api';

interface OrderItem {
    productId: string;
    productName: string;
    slug: string;
    image: string;
    size: string;
    color: string;
    unitPrice: number;
    quantity: number;
}

interface ShippingAddress {
    fullName: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
}

interface Order {
    id: string;
    orderNumber: string;
    status: string;
    paymentStatus: string;
    totalAmount: number;
    createdAt: string;
    expectedDeliveryDate?: string;
    shippingAddress?: ShippingAddress;
    items: OrderItem[];
}

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await ordersAPI.getAll();
                setOrders(response.data.orders || []);
            } catch {
                setOrders([]);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <p className="text-gray-600">Loading orders...</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8">My Orders</h1>

            {orders.length === 0 ? (
                <Card>
                    <CardContent className="p-8 text-center">
                        <p className="text-gray-600 mb-4">You have no orders yet.</p>
                        <Link href="/shop">
                            <Button variant="luxury">Start Shopping</Button>
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => {
                        const shippingAddress = order.shippingAddress;
                        const expectedDelivery = order.expectedDeliveryDate
                            ? new Date(order.expectedDeliveryDate).toLocaleDateString()
                            : 'TBD';

                        return (
                            <Card key={order.id}>
                                <CardHeader>
                                    <CardTitle className="text-lg">Order #{order.orderNumber}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                                        <div className="text-sm text-gray-600">
                                            <p>Placed on {new Date(order.createdAt).toLocaleString()}</p>
                                            <p>Expected delivery: {expectedDelivery}</p>
                                        </div>
                                        <p className="font-semibold">Total: {formatPrice(order.totalAmount)}</p>
                                    </div>
                                    <div className="mb-4 p-3 bg-gray-50 rounded-md text-sm text-gray-700">
                                        <p className="font-medium mb-1">Shipping Address</p>
                                        {shippingAddress ? (
                                            <>
                                                <p>{shippingAddress.fullName}, {shippingAddress.phone}</p>
                                                <p>
                                                    {shippingAddress.addressLine1}
                                                    {shippingAddress.addressLine2 ? `, ${shippingAddress.addressLine2}` : ''}
                                                </p>
                                                <p>
                                                    {shippingAddress.city}, {shippingAddress.state} - {shippingAddress.pincode}
                                                </p>
                                                <p>{shippingAddress.country}</p>
                                            </>
                                        ) : (
                                            <p>No shipping address available for this order.</p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        {order.items.map((item) => (
                                            <div key={`${order.id}-${item.productId}-${item.size}-${item.color}`} className="flex items-center justify-between border-t pt-2 text-sm">
                                                <span>
                                                    {item.productName} ({item.size}/{item.color}) x {item.quantity}
                                                </span>
                                                <span>{formatPrice(item.unitPrice * item.quantity)}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
