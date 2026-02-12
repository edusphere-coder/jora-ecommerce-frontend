'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { formatPrice } from '@/lib/utils';
import { cartAPI, ordersAPI } from '@/lib/api';

type PaymentMethod = 'card' | 'upi' | 'netbanking';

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

export default function PaymentPage() {
    const router = useRouter();
    const [cartItems, setCartItems] = useState<CartApiItem[]>([]);
    const [loadingCart, setLoadingCart] = useState(true);

    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
    const [cardNumber, setCardNumber] = useState('');
    const [cardName, setCardName] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const [upiId, setUpiId] = useState('');
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');
    const [shippingAddress, setShippingAddress] = useState({
        fullName: '',
        phone: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        pincode: '',
        country: 'India',
    });

    useEffect(() => {
        const fetchCart = async () => {
            try {
                const response = await cartAPI.get();
                setCartItems(response.data.items || []);
            } catch {
                setCartItems([]);
            } finally {
                setLoadingCart(false);
            }
        };

        fetchCart();
    }, []);

    const subtotal = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
    }, [cartItems]);

    const shipping = subtotal > 1000 ? 0 : 100;
    const tax = subtotal * 0.18;
    const total = subtotal + shipping + tax;

    const formatCardNumber = (value: string) => {
        const digitsOnly = value.replace(/\D/g, '').slice(0, 16);
        return digitsOnly.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
    };

    const handleCardNumberChange = (value: string) => {
        const formatted = formatCardNumber(value);
        setCardNumber(formatted);
    };

    const formatExpiry = (value: string) => {
        const digitsOnly = value.replace(/\D/g, '').slice(0, 4);
        if (digitsOnly.length <= 2) {
            return digitsOnly;
        }
        return `${digitsOnly.slice(0, 2)}/${digitsOnly.slice(2)}`;
    };

    const handleExpiryChange = (value: string) => {
        const formatted = formatExpiry(value);
        setExpiry(formatted);
    };

    const validatePayment = () => {
        if (paymentMethod === 'card') {
            if (!cardName || !cardNumber || !expiry || !cvv) {
                return 'Please fill all card details';
            }

            if (cardNumber.replace(/\s/g, '').length !== 16) {
                return 'Card number must be exactly 16 digits in 4-4-4-4 format';
            }

            if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
                return 'Expiry must be in MM/YY format';
            }
        }

        if (paymentMethod === 'upi' && !upiId) {
            return 'Please enter your UPI ID';
        }

        if (!shippingAddress.fullName || !shippingAddress.phone || !shippingAddress.addressLine1 || !shippingAddress.city || !shippingAddress.state || !shippingAddress.pincode || !shippingAddress.country) {
            return 'Please fill all required shipping address fields';
        }

        return '';
    };

    const handlePayNow = async () => {
        setError('');

        if (cartItems.length === 0) {
            setError('Your cart is empty. Add items before payment.');
            return;
        }

        const validationError = validatePayment();
        if (validationError) {
            setError(validationError);
            return;
        }

        setProcessing(true);

        try {
            await ordersAPI.create({ shippingAddress, paymentMethod });
            router.push('/orders');
        } catch {
            setError('Payment or order creation failed. Please try again.');
        } finally {
            setProcessing(false);
        }
    };

    if (loadingCart) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <p className="text-gray-600">Loading payment details...</p>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h1 className="text-4xl font-bold mb-4">Payment</h1>
                <p className="text-gray-600 mb-8">Your cart is empty.</p>
                <Link href="/cart">
                    <Button variant="luxury">Go to Cart</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8">Payment Gateway</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Select Payment Method</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="mb-8">
                                <h3 className="text-lg font-semibold mb-4">Shipping Address</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input placeholder="Full name" value={shippingAddress.fullName} onChange={(e) => setShippingAddress((prev) => ({ ...prev, fullName: e.target.value }))} autoComplete="name" />
                                    <Input placeholder="Phone number" value={shippingAddress.phone} onChange={(e) => setShippingAddress((prev) => ({ ...prev, phone: e.target.value }))} autoComplete="tel" />
                                    <Input placeholder="Address line 1" value={shippingAddress.addressLine1} onChange={(e) => setShippingAddress((prev) => ({ ...prev, addressLine1: e.target.value }))} autoComplete="address-line1" />
                                    <Input placeholder="Address line 2 (optional)" value={shippingAddress.addressLine2} onChange={(e) => setShippingAddress((prev) => ({ ...prev, addressLine2: e.target.value }))} autoComplete="address-line2" />
                                    <Input placeholder="City" value={shippingAddress.city} onChange={(e) => setShippingAddress((prev) => ({ ...prev, city: e.target.value }))} autoComplete="address-level2" />
                                    <Input placeholder="State" value={shippingAddress.state} onChange={(e) => setShippingAddress((prev) => ({ ...prev, state: e.target.value }))} autoComplete="address-level1" />
                                    <Input placeholder="Pincode" value={shippingAddress.pincode} onChange={(e) => setShippingAddress((prev) => ({ ...prev, pincode: e.target.value }))} autoComplete="postal-code" />
                                    <Input placeholder="Country" value={shippingAddress.country} onChange={(e) => setShippingAddress((prev) => ({ ...prev, country: e.target.value }))} autoComplete="country-name" />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="radio" name="paymentMethod" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                                    <span>Credit / Debit Card</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="radio" name="paymentMethod" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} />
                                    <span>UPI</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="radio" name="paymentMethod" checked={paymentMethod === 'netbanking'} onChange={() => setPaymentMethod('netbanking')} />
                                    <span>Net Banking</span>
                                </label>
                            </div>

                            {paymentMethod === 'card' && (
                                <div className="mt-6 space-y-4">
                                    <Input placeholder="Name on card" value={cardName} onChange={(e) => setCardName(e.target.value)} autoComplete="cc-name" />
                                    <Input placeholder="Card number" value={cardNumber} onChange={(e) => handleCardNumberChange(e.target.value)} inputMode="numeric" maxLength={19} autoComplete="cc-number" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input placeholder="MM/YY" value={expiry} onChange={(e) => handleExpiryChange(e.target.value)} inputMode="numeric" maxLength={5} className="text-center tracking-wider" autoComplete="cc-exp" />
                                        <Input placeholder="CVV" value={cvv} onChange={(e) => setCvv(e.target.value)} inputMode="numeric" maxLength={4} autoComplete="cc-csc" />
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'upi' && (
                                <div className="mt-6">
                                    <Input placeholder="Enter UPI ID (example@upi)" value={upiId} onChange={(e) => setUpiId(e.target.value)} />
                                </div>
                            )}

                            {paymentMethod === 'netbanking' && <p className="mt-6 text-gray-600 text-sm">You will be redirected to your bank after clicking Pay Now.</p>}

                            {error && <div className="mt-4 bg-red-50 text-red-600 p-3 rounded-md text-sm">{error}</div>}

                            <div className="mt-6 flex gap-3">
                                <Link href="/cart">
                                    <Button variant="outline">Back to Cart</Button>
                                </Link>
                                <Button variant="luxury" onClick={handlePayNow} disabled={processing}>
                                    {processing ? 'Processing Payment...' : `Pay ${formatPrice(total)}`}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-1">
                    <Card>
                        <CardHeader>
                            <CardTitle>Payment Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                            <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
                            <div className="flex justify-between"><span>Tax (18%)</span><span>{formatPrice(tax)}</span></div>
                            <div className="border-t pt-3 flex justify-between font-bold text-lg"><span>Total</span><span>{formatPrice(total)}</span></div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
