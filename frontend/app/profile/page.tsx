'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { authAPI } from '@/lib/api';

interface ProfileUser {
    name: string;
    email: string;
    phone?: string;
}

export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState<ProfileUser | null>(null);

    useEffect(() => {
        const fetchProfile = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                return;
            }

            try {
                const response = await authAPI.getMe();
                setUser(response.data.user);
            } catch {
                setUser(null);
            }
        };

        fetchProfile();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        router.push('/login');
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-3xl">
            <h1 className="text-4xl font-bold mb-8">Profile</h1>

            <Card className="mb-6">
                <CardHeader>
                    <CardTitle>Account</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-gray-700 space-y-1 mb-4">
                        <p><span className="font-medium">Name:</span> {user?.name || '-'}</p>
                        <p><span className="font-medium">Email:</span> {user?.email || '-'}</p>
                        <p><span className="font-medium">Phone:</span> {user?.phone || '-'}</p>
                    </div>
                    <div className="flex gap-3">
                        <Link href="/orders">
                            <Button variant="luxury">View My Orders</Button>
                        </Link>
                        {user && (
                            <Button variant="outline" onClick={handleLogout}>Logout</Button>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
