'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function B2BPortalPage() {
    const [formData, setFormData] = useState({
        businessName: '',
        industry: '',
        contactName: '',
        email: '',
        phone: '',
        expectedVolume: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        // Mock API call
        console.log('B2B Inquiry:', formData);
    };

    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center text-white overflow-hidden bg-black">
                <Image
                    src="/accessories-collection.png"
                    alt="B2B Wholesale"
                    fill
                    className="object-cover opacity-50 grayscale"
                />
                <div className="relative z-10 text-center space-y-4 px-4">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase">Wholesale Portal</h1>
                    <p className="tracking-widest font-light text-lg">PARTNER WITH JORA LUXURY</p>
                </div>
            </section>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-20 lg:py-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

                    {/* Information Section */}
                    <div className="space-y-12">
                        <div className="space-y-6">
                            <h2 className="text-4xl font-bold tracking-tight">Expand Your Portfolio</h2>
                            <p className="text-xl text-gray-600 font-light leading-relaxed">
                                JORA offers exclusive B2B partnerships for luxury boutiques, high-end retailers, and distribution networks. Our wholesale program provides access to artisanal collections with flexible MOQ and dedicated support.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <h3 className="font-bold text-lg uppercase tracking-wider">Custom Slabs</h3>
                                <p className="text-gray-500">Tiered pricing structures based on order volume and long-term commitment.</p>
                            </div>
                            <div className="space-y-4">
                                <h3 className="font-bold text-lg uppercase tracking-wider">Fast Logistics</h3>
                                <p className="text-gray-500">Express global shipping and priority order processing for all partners.</p>
                            </div>
                            <div className="space-y-4">
                                <h3 className="font-bold text-lg uppercase tracking-wider">Brand Support</h3>
                                <p className="text-gray-500">High-resolution marketing assets, point-of-sale materials, and brand training.</p>
                            </div>
                            <div className="space-y-4">
                                <h3 className="font-bold text-lg uppercase tracking-wider">Early Access</h3>
                                <p className="text-gray-500">Preview and pre-order upcoming seasonal collections before public release.</p>
                            </div>
                        </div>
                    </div>

                    {/* Registration Form */}
                    <Card className="shadow-2xl border-none">
                        <CardHeader className="bg-gray-50 py-10 text-center">
                            <CardTitle className="text-3xl font-bold uppercase tracking-tight">Wholesale Inquiry</CardTitle>
                            <p className="text-gray-500 font-light">Join the JORA retail network</p>
                        </CardHeader>
                        <CardContent className="p-10">
                            {submitted ? (
                                <div className="text-center py-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                    <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">Request Received</h3>
                                    <p className="text-gray-600">Our B2B relations manager will contact you within 24 hours.</p>
                                    <Button variant="outline" className="mt-8" onClick={() => setSubmitted(false)}>Send Another Request</Button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Business Name</label>
                                            <Input
                                                required
                                                placeholder="e.g. Vogue Boutique"
                                                value={formData.businessName}
                                                onChange={e => setFormData({ ...formData, businessName: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Industry</label>
                                            <Input
                                                required
                                                placeholder="e.g. Retailer"
                                                value={formData.industry}
                                                onChange={e => setFormData({ ...formData, industry: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Contact Name</label>
                                        <Input
                                            required
                                            placeholder="Your Full Name"
                                            value={formData.contactName}
                                            onChange={e => setFormData({ ...formData, contactName: e.target.value })}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email Address</label>
                                            <Input
                                                type="email"
                                                required
                                                placeholder="official@company.com"
                                                value={formData.email}
                                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Phone Number</label>
                                            <Input
                                                required
                                                placeholder="+91"
                                                value={formData.phone}
                                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Expected Monthly Volume</label>
                                        <Input
                                            placeholder="e.g. 50-100 units"
                                            value={formData.expectedVolume}
                                            onChange={e => setFormData({ ...formData, expectedVolume: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Special Requirements</label>
                                        <textarea
                                            className="w-full h-32 p-4 border border-gray-200 focus:outline-none focus:ring-1 focus:ring-black rounded-sm"
                                            placeholder="How can we assist you?"
                                            value={formData.message}
                                            onChange={e => setFormData({ ...formData, message: e.target.value })}
                                        />
                                    </div>

                                    <Button variant="luxury" size="lg" className="w-full">Submit Partnership Request</Button>
                                </form>
                            )}
                        </CardContent>
                    </Card>

                </div>
            </div>
        </div>
    );
}
