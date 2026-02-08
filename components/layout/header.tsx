'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import UserMenu from '@/components/user-menu';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto px-4">
                <div className="flex h-20 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-3xl font-bold tracking-tighter">JORA</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link href="/shop" className="text-sm font-medium hover:text-amber-700 transition-colors">
                            Shop
                        </Link>
                        <Link href="/collections" className="text-sm font-medium hover:text-amber-700 transition-colors">
                            Collections
                        </Link>
                        <Link href="/lookbook" className="text-sm font-medium hover:text-amber-700 transition-colors">
                            Lookbook
                        </Link>
                        <Link href="/about" className="text-sm font-medium hover:text-amber-700 transition-colors">
                            About
                        </Link>
                        <Link href="/contact" className="text-sm font-medium hover:text-amber-700 transition-colors">
                            Contact
                        </Link>
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-4">
                        <Link href="/wishlist" className="p-2 hover:text-amber-700 transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </Link>
                        <Link href="/cart" className="p-2 hover:text-amber-700 transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                        </Link>
                        <div className="hidden md:block">
                            <UserMenu />
                        </div>

                        {/* Mobile menu button */}
                        <button
                            className="md:hidden p-2"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <nav className="md:hidden py-4 space-y-4">
                        <Link href="/shop" className="block text-sm font-medium hover:text-amber-700 transition-colors">
                            Shop
                        </Link>
                        <Link href="/collections" className="block text-sm font-medium hover:text-amber-700 transition-colors">
                            Collections
                        </Link>
                        <Link href="/lookbook" className="block text-sm font-medium hover:text-amber-700 transition-colors">
                            Lookbook
                        </Link>
                        <Link href="/about" className="block text-sm font-medium hover:text-amber-700 transition-colors">
                            About
                        </Link>
                        <Link href="/contact" className="block text-sm font-medium hover:text-amber-700 transition-colors">
                            Contact
                        </Link>
                        <div className="pt-4 border-t">
                            <UserMenu />
                        </div>
                    </nav>
                )}
            </div>
        </header>
    );
}
