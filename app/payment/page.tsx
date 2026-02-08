'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { cartAPI, ordersAPI } from '@/lib/api';
import Image from 'next/image';

interface Cart {
    _id: string;
    userId: string;
    items: any[];
    totalAmount: number;
    totalItems: number;
}

export default function PaymentPage() {
    const router = useRouter();
    const [cart, setCart] = useState<Cart | null>(null);
    const [checkoutData, setCheckoutData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking' | 'qrcode'>('card');
    const [showQRModal, setShowQRModal] = useState(false);

    const [cardData, setCardData] = useState({
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: '',
    });

    const [upiData, setUpiData] = useState({
        upiId: '',
    });

    const [bankingData, setBankingData] = useState({
        bank: '',
        accountNumber: '',
        ifscCode: '',
    });

    useEffect(() => {
        // Get checkout data from localStorage
        const data = localStorage.getItem('checkoutData');
        if (!data) {
            router.push('/checkout');
            return;
        }
        setCheckoutData(JSON.parse(data));

        // Fetch cart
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

    const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let { name, value } = e.target;

        // Format card number
        if (name === 'cardNumber') {
            value = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
            if (value.length > 19) value = value.slice(0, 19);
        }

        // Format expiry date
        if (name === 'expiryDate') {
            value = value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            if (value.length > 5) value = value.slice(0, 5);
        }

        // Limit CVV to 4 digits
        if (name === 'cvv') {
            value = value.replace(/\D/g, '').slice(0, 4);
        }

        setCardData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateCard = () => {
        if (!cardData.cardNumber || cardData.cardNumber.replace(/\s/g, '').length !== 16) {
            alert('Please enter a valid 16-digit card number');
            return false;
        }
        if (!cardData.cardName || cardData.cardName.trim() === '') {
            alert('Please enter cardholder name');
            return false;
        }
        if (!cardData.expiryDate || cardData.expiryDate.length !== 5) {
            alert('Please enter a valid expiry date (MM/YY)');
            return false;
        }
        if (!cardData.cvv || cardData.cvv.length < 3) {
            alert('Please enter a valid CVV');
            return false;
        }
        return true;
    };

    const validateUPI = () => {
        if (!upiData.upiId || !upiData.upiId.includes('@')) {
            alert('Please enter a valid UPI ID (e.g., username@upi)');
            return false;
        }
        return true;
    };

    const validateBanking = () => {
        if (!bankingData.bank) {
            alert('Please select a bank');
            return false;
        }
        if (!bankingData.accountNumber || bankingData.accountNumber.length < 10) {
            alert('Please enter a valid account number');
            return false;
        }
        if (!bankingData.ifscCode || bankingData.ifscCode.length !== 11) {
            alert('Please enter a valid IFSC code (11 characters)');
            return false;
        }
        return true;
    };

    const validateQRCode = () => {
        return true;
    };

    const handlePayment = async () => {
        let isValid = false;

        switch (paymentMethod) {
            case 'card':
                isValid = validateCard();
                break;
            case 'upi':
                isValid = validateUPI();
                break;
            case 'netbanking':
                isValid = validateBanking();
                break;
            case 'qrcode':
                isValid = validateQRCode();
                break;
        }

        if (!isValid) return;

        setProcessing(true);

        try {
            // Simulate payment processing
            await new Promise(resolve => setTimeout(resolve, 2000));

            const shippingCost = cart!.totalAmount > 1000 ? 0 : 100;
            const tax = cart!.totalAmount * 0.18;
            const totalPrice = cart!.totalAmount + shippingCost + tax;

            // Create order in database
            await ordersAPI.create({
                items: cart!.items,
                totalAmount: cart!.totalAmount,
                shippingCost,
                tax,
                totalPrice,
                paymentMethod,
                shippingAddress: checkoutData,
            });

            // Clear checkout data
            localStorage.removeItem('checkoutData');

            // Clear cart
            await cartAPI.clear();

            // Show success message
            alert('Payment successful! Your order has been placed.');

            // Redirect to orders page
            router.push('/orders');
        } catch (error) {
            console.error('Payment error:', error);
            alert('Payment failed. Please try again.');
        } finally {
            setProcessing(false);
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

    if (!cart || !checkoutData) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h1 className="text-4xl font-bold mb-4">Loading Payment...</h1>
            </div>
        );
    }

    const shippingCost = cart.totalAmount > 1000 ? 0 : 100;
    const tax = cart.totalAmount * 0.18;
    const total = cart.totalAmount + shippingCost + tax;

    const paymentMethods = [
        {
            id: 'card',
            name: 'Card',
            icon: '💳',
            description: 'Credit/Debit Card'
        },
        {
            id: 'upi',
            name: 'UPI',
            icon: '📱',
            description: 'Google Pay, PhonePe, Paytm'
        },
        {
            id: 'netbanking',
            name: 'Net Banking',
            icon: '🏦',
            description: 'Mobile Banking'
        },
        {
            id: 'qrcode',
            name: 'QR Code',
            icon: '📲',
            description: 'Scan to Pay'
        }
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8">Payment</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Payment Form */}
                <div className="lg:col-span-2">
                    <Card>
                        <CardContent className="p-6">
                            <h2 className="text-2xl font-bold mb-6">Select Payment Method</h2>

                            {/* Shipping Info Summary */}
                            <div className="bg-gray-50 p-4 rounded-lg mb-6">
                                <h3 className="font-semibold mb-2">Shipping To:</h3>
                                <p className="text-sm text-gray-600">
                                    {checkoutData.firstName} {checkoutData.lastName}<br />
                                    {checkoutData.street}<br />
                                    {checkoutData.city}, {checkoutData.state} {checkoutData.zipCode}<br />
                                    {checkoutData.country}
                                </p>
                            </div>

                            {/* Payment Method Selection */}
                            <div className="grid grid-cols-2 gap-3 mb-6">
                                {paymentMethods.map((method) => (
                                    <button
                                        key={method.id}
                                        onClick={() => setPaymentMethod(method.id as any)}
                                        className={`p-4 rounded-lg border-2 transition-all ${
                                            paymentMethod === method.id
                                                ? 'border-amber-700 bg-amber-50'
                                                : 'border-gray-200 hover:border-amber-400'
                                        }`}
                                    >
                                        <div className="text-3xl mb-2">{method.icon}</div>
                                        <div className="font-semibold text-sm">{method.name}</div>
                                        <div className="text-xs text-gray-600">{method.description}</div>
                                    </button>
                                ))}
                            </div>

                            {/* Card Payment */}
                            {paymentMethod === 'card' && (
                                <div className="space-y-4">
                                    <h3 className="font-semibold text-lg">Credit/Debit Card</h3>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Cardholder Name</label>
                                        <Input
                                            placeholder="John Doe"
                                            name="cardName"
                                            value={cardData.cardName}
                                            onChange={handleCardChange}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Card Number</label>
                                        <Input
                                            placeholder="1234 5678 9012 3456"
                                            name="cardNumber"
                                            value={cardData.cardNumber}
                                            onChange={handleCardChange}
                                            maxLength={19}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Expiry Date</label>
                                            <Input
                                                placeholder="MM/YY"
                                                name="expiryDate"
                                                value={cardData.expiryDate}
                                                onChange={handleCardChange}
                                                maxLength={5}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">CVV</label>
                                            <Input
                                                placeholder="123"
                                                name="cvv"
                                                value={cardData.cvv}
                                                onChange={handleCardChange}
                                                maxLength={4}
                                                type="password"
                                            />
                                        </div>
                                    </div>

                                    <div className="bg-blue-50 p-4 rounded-lg text-sm">
                                        <p className="font-semibold mb-2">Test Card Numbers:</p>
                                        <p className="text-gray-600">• 4242 4242 4242 4242 (Success)</p>
                                        <p className="text-gray-600">• Any future expiry date & 3-digit CVV</p>
                                    </div>
                                </div>
                            )}

                            {/* UPI Payment */}
                            {paymentMethod === 'upi' && (
                                <div className="space-y-4">
                                    <h3 className="font-semibold text-lg">UPI Payment</h3>
                                    <p className="text-gray-600 text-sm">Works with Google Pay, PhonePe, Paytm, BHIM, WhatsApp Pay & other UPI apps</p>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">UPI ID</label>
                                        <Input
                                            placeholder="username@upi"
                                            name="upiId"
                                            value={upiData.upiId}
                                            onChange={(e) => setUpiData({ upiId: e.target.value })}
                                        />
                                    </div>
                                    <div className="bg-green-50 p-4 rounded-lg text-sm">
                                        <p className="font-semibold mb-2">Popular UPI IDs:</p>
                                        <p className="text-gray-600">• username@googlepay</p>
                                        <p className="text-gray-600">• username@okhdfcbank</p>
                                        <p className="text-gray-600">• username@phonepe</p>
                                    </div>
                                </div>
                            )}

                            {/* Net Banking */}
                            {paymentMethod === 'netbanking' && (
                                <div className="space-y-4">
                                    <h3 className="font-semibold text-lg">Mobile Banking</h3>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Select Bank</label>
                                        <select
                                            value={bankingData.bank}
                                            onChange={(e) => setBankingData({ ...bankingData, bank: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-700"
                                        >
                                            <option value="">-- Select Bank --</option>
                                            <option value="hdfc">HDFC Bank</option>
                                            <option value="icici">ICICI Bank</option>
                                            <option value="axis">Axis Bank</option>
                                            <option value="sbi">State Bank of India</option>
                                            <option value="kotak">Kotak Mahindra Bank</option>
                                            <option value="indusind">IndusInd Bank</option>
                                            <option value="federal">Federal Bank</option>
                                            <option value="yes">YES Bank</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Account Number</label>
                                        <Input
                                            placeholder="0123456789"
                                            name="accountNumber"
                                            value={bankingData.accountNumber}
                                            onChange={(e) => setBankingData({ ...bankingData, accountNumber: e.target.value })}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">IFSC Code</label>
                                        <Input
                                            placeholder="HDFC0000001"
                                            name="ifscCode"
                                            value={bankingData.ifscCode}
                                            onChange={(e) => setBankingData({ ...bankingData, ifscCode: e.target.value })}
                                            maxLength={11}
                                        />
                                    </div>

                                    <div className="bg-purple-50 p-4 rounded-lg text-sm">
                                        <p className="font-semibold mb-2">Use your bank's mobile app to authorize payment</p>
                                        <p className="text-gray-600">You'll be redirected to your bank's secure portal</p>
                                    </div>
                                </div>
                            )}

                            {/* QR Code Payment */}
                            {paymentMethod === 'qrcode' && (
                                <div className="space-y-4">
                                    <h3 className="font-semibold text-lg">Scan to Pay</h3>
                                    <div className="flex justify-center">
                                        <div className="bg-gray-100 p-8 rounded-lg">
                                            <svg className="w-48 h-48" viewBox="0 0 100 100" fill="black">
                                                <rect x="10" y="10" width="30" height="30" />
                                                <rect x="50" y="10" width="30" height="30" />
                                                <rect x="10" y="50" width="30" height="30" />
                                                <rect x="15" y="15" width="20" height="20" fill="white" />
                                                <rect x="55" y="15" width="20" height="20" fill="white" />
                                                <rect x="15" y="55" width="20" height="20" fill="white" />
                                                <circle cx="50" cy="50" r="8" fill="black" />
                                                <circle cx="50" cy="50" r="5" fill="white" />
                                            </svg>
                                        </div>
                                    </div>
                                    <p className="text-center text-gray-600">Scan this QR code with your phone to pay</p>
                                    <p className="text-center text-sm text-gray-500">Works with any UPI app</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <div className="mt-6 flex gap-4">
                        <Button variant="outline" onClick={() => router.back()} className="flex-1">
                            Back
                        </Button>
                        <Button onClick={handlePayment} disabled={processing} className="flex-1">
                            {processing ? 'Processing Payment...' : `Pay ₹${total.toFixed(2)}`}
                        </Button>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <Card className="sticky top-24">
                        <CardContent className="p-6">
                            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>

                            <div className="space-y-2 mb-4 text-sm">
                                {cart.items.map((item, idx) => (
                                    <div key={item._id} className="flex justify-between">
                                        <span>{item.name} x{item.quantity}</span>
                                        <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t pt-4 space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>₹{cart.totalAmount.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span>{shippingCost === 0 ? 'FREE' : `₹${shippingCost.toFixed(2)}`}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Tax (18%)</span>
                                    <span>₹{tax.toFixed(2)}</span>
                                </div>
                                <div className="border-t pt-2">
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total</span>
                                        <span>₹{total.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
