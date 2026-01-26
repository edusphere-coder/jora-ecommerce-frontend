export interface User {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
    phone?: string;
    role: 'customer' | 'b2b' | 'admin';
    is_verified: boolean;
    created_at: string;
}

export interface Product {
    id: string;
    name: string;
    slug: string;
    description?: string;
    fabric_details?: string;
    care_instructions?: string;
    base_price: number;
    discount_percentage: number;
    category_id?: number;
    is_active: boolean;
    created_at: string;
    variants: ProductVariant[];
}

export interface ProductVariant {
    id: number;
    product_id: string;
    sku: string;
    size: string;
    color: string;
    stock_quantity: number;
    price_override?: number;
    images?: string[];
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    description?: string;
    image_url?: string;
    parent_id?: number;
    display_order: number;
}

export interface CartItem {
    id: number;
    product_variant_id: number;
    quantity: number;
    variant: ProductVariant;
}

export interface Address {
    id: number;
    user_id: string;
    type: 'shipping' | 'billing';
    address_line1: string;
    address_line2?: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    is_default: boolean;
}

export interface Order {
    id: string;
    order_number: string;
    status: string;
    payment_status: string;
    subtotal: number;
    shipping_cost: number;
    tax_amount: number;
    discount_amount: number;
    total_amount: number;
    created_at: string;
    items: OrderItem[];
}

export interface OrderItem {
    id: number;
    product_name: string;
    variant_details: string;
    quantity: number;
    unit_price: number;
    total_price: number;
}
