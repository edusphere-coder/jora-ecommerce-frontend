'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { authAPI } from '@/lib/api';

export default function UserMenu() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    setLoading(false);
                    return;
                }
                const response = await authAPI.getMe();
                setUser(response.data.user);
            } catch (error) {
                localStorage.removeItem('token');
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setUser(null);
        setIsOpen(false);
        router.push('/login');
    };

    if (loading) {
        return null;
    }

    if (!user) {
        return (
            <div className="flex gap-2">
                <Link href="/login">
                    <Button variant="outline" size="sm">Login</Button>
                </Link>
                <Link href="/register">
                    <Button size="sm">Register</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg hover:bg-gray-100 hover:text-amber-700 transition-colors"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-3 border-b border-gray-200">
                        <p className="text-sm font-semibold">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                        {user.phone && <p className="text-xs text-gray-500">{user.phone}</p>}
                    </div>
                    
                    <Link
                        href="/orders"
                        onClick={() => setIsOpen(false)}
                        className="block px-4 py-2 text-sm hover:bg-gray-100 transition-colors"
                    >
                        My Orders
                    </Link>
                    
                    <Link
                        href="/wishlist"
                        onClick={() => setIsOpen(false)}
                        className="block px-4 py-2 text-sm hover:bg-gray-100 transition-colors"
                    >
                        My Wishlist
                    </Link>
                    
                    <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 transition-colors border-t border-gray-200 mt-2"
                    >
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
}
