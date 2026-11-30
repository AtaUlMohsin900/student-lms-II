'use client';

import { useAuthStore } from "@/features/auth/authStore";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isAuthenticated, authChecked } = useAuthStore();
    const router = useRouter();
    const pathName = usePathname();
    const [isLoading, setIsLoading] = useState(true);
    const isAdminLoginPage = pathName === '/admin/login';

    useEffect(() => {
        if (isAdminLoginPage) {
            setIsLoading(false);
            return;
        }
        if (!authChecked) {
            return;
        }
        const timer = setTimeout(() => {
            if (!isAuthenticated) {
                router.push('/admin/login');
                return;
            }

            if (user && user.role !== 'super_admin') {
                router.push('/admin/login');
                return;
            }
            setIsLoading(false);
        }, 100);

        if (!isAuthenticated) {
            router.push('/login');
            return;
        }

        if (user && user.role !== 'admin') {
            router.push('/login');
            return;
        }
    }, [authChecked, isAuthenticated, user, router, isAdminLoginPage]);

    if (isAdminLoginPage) {
        return <>{children}</>;
    }

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600">
                </div>
            </div >
        )
    }

    if (!isAuthenticated || !user || user.role !== 'super_admin') {
        return null;
    }

    return (
        <div className='flex flex-col lg:flex-row min-h-screen '>
            <div className='flex-1 flex flex-col'>
                <main className='flex-1 overflow-y-auto p-4 lg:p-6 bg-gray-100'>
                    {children}
                </main>
            </div>
        </div>
    );
}
