'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { authAPI } from '@/lib/api';

export default function UserMenu() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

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

    const handleLogout = () => {
        localStorage.removeItem('token');
        setUser(null);
        router.push('/login');
    };

    if (loading) {
        return null;
    }

    if (!user) {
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

    return (
        <div className="flex items-center gap-4">
            <div className="text-right">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
            </div>
            <Button variant="destructive" size="sm" onClick={handleLogout}>
                Logout
            </Button>
        </div>
    );
}
