'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import UserMenu from '@/components/user-menu';
import { cartAPI } from '@/lib/api';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [totalCartItems, setTotalCartItems] = useState(0);
    const pathname = usePathname();

    useEffect(() => {
        const token = localStorage.getItem('token');

        if (!token) {
            const frame = requestAnimationFrame(() => {
                setTotalCartItems(0);
            });

            return () => cancelAnimationFrame(frame);
        }

        let isCancelled = false;
        let frame: number | undefined;

        const fetchCartCount = async () => {
            try {
                const response = await cartAPI.get();
                const count = (response.data.items || []).reduce(
                    (sum: number, item: { quantity: number }) => sum + item.quantity,
                    0
                );

                if (!isCancelled) {
                    frame = requestAnimationFrame(() => {
                        setTotalCartItems(count);
                    });
                }
            } catch {
                if (!isCancelled) {
                    frame = requestAnimationFrame(() => {
                        setTotalCartItems(0);
                    });
                }
            }
        };

        fetchCartCount();

        return () => {
            isCancelled = true;
            if (frame) {
                cancelAnimationFrame(frame);
            }
        };
    }, [pathname]);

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
                    <div className="flex items-center gap-4">
                        <Link href="/cart" className="relative inline-flex h-6 w-6 items-center justify-center hover:text-amber-700 transition-colors" aria-label="Cart">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            {totalCartItems > 0 && (
                                <span className="absolute -right-2 -top-2 min-w-5 h-5 px-1 rounded-full bg-black text-white text-xs flex items-center justify-center">
                                    {totalCartItems}
                                </span>
                            )}
                        </Link>
                        <Link href="/profile" className="inline-flex h-6 w-6 items-center justify-center hover:text-amber-700 transition-colors" aria-label="Profile">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4 20a8 8 0 0116 0" />
                            </svg>
                        </Link>
                        <div className="hidden md:block">
                            <UserMenu />
                        </div>

                        {/* Mobile menu button */}
                        <button
                            className="md:hidden"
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
                        <Link href="/profile" className="block text-sm font-medium hover:text-amber-700 transition-colors">
                            Profile
                        </Link>
                        <Link href="/cart" className="block text-sm font-medium hover:text-amber-700 transition-colors">
                            Cart {totalCartItems > 0 ? `(${totalCartItems})` : ''}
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
