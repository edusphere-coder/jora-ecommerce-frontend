'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function UserMenu() {
    const pathname = usePathname();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const syncAuth = () => {
            const token = localStorage.getItem('token');
            setIsLoggedIn(Boolean(token));
            setLoading(false);
        };

        syncAuth();
        window.addEventListener('storage', syncAuth);

        return () => {
            window.removeEventListener('storage', syncAuth);
        };
    }, [pathname]);

    if (loading) {
        return null;
    }

    if (!isLoggedIn) {
        return (
            <div className="flex gap-2">
                <Link href="/login">
                    <Button variant="outline">Login</Button>
                </Link>
                <Link href="/register">
                    <Button>Register</Button>
                </Link>
            </div>
        );
    }

    return null;
}
