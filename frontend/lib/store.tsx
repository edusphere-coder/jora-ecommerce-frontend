'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export interface LocalCartItem {
    id: number;
    productId: string;
    productName: string;
    slug: string;
    image: string;
    size: string;
    color: string;
    unitPrice: number;
    quantity: number;
}

export interface LocalOrder {
    id: string;
    orderNumber: string;
    createdAt: string;
    expectedDeliveryDate: string;
    totalAmount: number;
    items: LocalCartItem[];
    shippingAddress: ShippingAddress;
}

export interface ShippingAddress {
    fullName: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
}

interface AppStoreValue {
    cartItems: LocalCartItem[];
    orders: LocalOrder[];
    addToCart: (item: Omit<LocalCartItem, 'id'>) => void;
    updateCartQuantity: (itemId: number, quantity: number) => void;
    removeFromCart: (itemId: number) => void;
    placeOrder: (shippingAddress: ShippingAddress) => LocalOrder | null;
}

const AppStoreContext = createContext<AppStoreValue | undefined>(undefined);

const CART_KEY = 'jora_cart_items';
const ORDERS_KEY = 'jora_orders';

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
    const [cartItems, setCartItems] = useState<LocalCartItem[]>(() => {
        if (typeof window === 'undefined') {
            return [];
        }

        const savedCart = localStorage.getItem(CART_KEY);
        return savedCart ? JSON.parse(savedCart) : [];
    });

    const [orders, setOrders] = useState<LocalOrder[]>(() => {
        if (typeof window === 'undefined') {
            return [];
        }

        const savedOrders = localStorage.getItem(ORDERS_KEY);
        return savedOrders ? JSON.parse(savedOrders) : [];
    });

    useEffect(() => {
        localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    }, [cartItems]);

    useEffect(() => {
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    }, [orders]);

    const addToCart = (item: Omit<LocalCartItem, 'id'>) => {
        setCartItems((previous) => {
            const existingItem = previous.find(
                (cartItem) =>
                    cartItem.productId === item.productId &&
                    cartItem.size === item.size &&
                    cartItem.color === item.color
            );

            if (existingItem) {
                return previous.map((cartItem) =>
                    cartItem.id === existingItem.id
                        ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
                        : cartItem
                );
            }

            return [...previous, { ...item, id: Date.now() }];
        });
    };

    const updateCartQuantity = (itemId: number, quantity: number) => {
        setCartItems((previous) =>
            previous.map((item) =>
                item.id === itemId ? { ...item, quantity: Math.max(1, quantity) } : item
            )
        );
    };

    const removeFromCart = (itemId: number) => {
        setCartItems((previous) => previous.filter((item) => item.id !== itemId));
    };

    const placeOrder = (shippingAddress: ShippingAddress) => {
        if (cartItems.length === 0) {
            return null;
        }

        const totalAmount = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
        const newOrder: LocalOrder = {
            id: `${Date.now()}`,
            orderNumber: `JORA-${Date.now()}`,
            createdAt: new Date().toISOString(),
            expectedDeliveryDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5).toISOString(),
            totalAmount,
            items: cartItems,
            shippingAddress,
        };

        setOrders((previous) => [newOrder, ...previous]);
        setCartItems([]);

        return newOrder;
    };

    const value = {
        cartItems,
        orders,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        placeOrder,
    };

    return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
    const context = useContext(AppStoreContext);

    if (!context) {
        throw new Error('useAppStore must be used within AppStoreProvider');
    }

    return context;
}