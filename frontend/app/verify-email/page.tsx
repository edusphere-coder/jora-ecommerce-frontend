'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { authAPI } from '@/lib/api';
import Link from 'next/link';
import axios from 'axios';

export default function VerifyEmailPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const token = searchParams.get('token');
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        if (!token) {
            setError('No verification token provided');
            setLoading(false);
            return;
        }

        const verifyEmail = async () => {
            try {
                await authAPI.verifyEmail(token);
                setSuccess('Email verified successfully! Redirecting to login...');
                setTimeout(() => {
                    router.push('/login');
                }, 2000);
            } catch (err: unknown) {
                const errorMsg = axios.isAxiosError(err)
                    ? (err.response?.data as { message?: string })?.message || 'Email verification failed'
                    : 'Email verification failed';
                setError(errorMsg);
            } finally {
                setLoading(false);
            }
        };

        verifyEmail();
    }, [token, router]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-2xl text-center">Verify Email</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {loading && (
                        <div className="text-center py-8">
                            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-amber-700"></div>
                            <p className="mt-3 text-gray-600">Verifying your email...</p>
                        </div>
                    )}

                    {error && !loading && (
                        <>
                            <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm text-center">
                                {error}
                            </div>
                            <Link href="/register">
                                <Button className="w-full mt-4">Back to Register</Button>
                            </Link>
                        </>
                    )}

                    {success && !loading && (
                        <>
                            <div className="bg-green-50 text-green-600 p-3 rounded-md text-sm text-center">
                                {success}
                            </div>
                            <Link href="/login">
                                <Button className="w-full mt-4">Go to Login</Button>
                            </Link>
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
