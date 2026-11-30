'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email.trim()) {
            toast.error('Please enter your email address');
            return;
        }

        setIsLoading(true);

        // Simulate password reset request / integration placeholder
        try {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            setIsSubmitted(true);
            toast.success('Password reset instructions sent!');
        } catch {
            toast.error('Failed to send reset link. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
            <Card className="max-w-md w-full shadow-lg border-gray-100">
                <CardHeader className="text-center space-y-2">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                        {isSubmitted ? (
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                        ) : (
                            <Mail className="w-6 h-6" />
                        )}
                    </div>
                    <CardTitle className="text-2xl font-bold text-gray-900">
                        {isSubmitted ? 'Check your email' : 'Forgot Password?'}
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                        {isSubmitted
                            ? `We have sent password reset instructions to ${email}`
                            : 'Enter your registered email address and we will send you instructions to reset your password.'}
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                    {isSubmitted ? (
                        <div className="space-y-4">
                            <p className="text-sm text-gray-500 text-center">
                                Did not receive the email? Check your spam folder or try again with a different address.
                            </p>
                            <Button
                                type="button"
                                variant="outline"
                                className="w-full"
                                onClick={() => setIsSubmitted(false)}
                            >
                                Try another email
                            </Button>
                            <div className="text-center">
                                <Link
                                    href="/login"
                                    className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
                                >
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to login
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                                    Email Address
                                </Label>
                                <div className="relative">
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="name@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="pl-10 h-11"
                                    />
                                    <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                                </div>
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Sending reset link...' : 'Send Reset Link'}
                            </Button>

                            <div className="text-center pt-2">
                                <Link
                                    href="/login"
                                    className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
                                >
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to login
                                </Link>
                            </div>
                        </form>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
