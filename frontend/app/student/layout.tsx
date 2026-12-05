'use client';

import { StudentMobileHeader, StudentSidebar } from "@/components/layout/StudentSidebar";
import { useAuthStore } from "@/features/auth/authStore";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

export default function StudentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isAuthenticated, authChecked } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        if (!authChecked) {
            return;
        }
        if (!isAuthenticated) {
            router.push('/login');
            return;
        }

        if (user && user.role !== 'student') {
            router.push('/login');
            return;
        }
    }, [authChecked, isAuthenticated, user, router]);

    if (!authChecked || !isAuthenticated || !user || user.role !== 'student') {
        return null;
    }

    return (
        <div className='flex flex-col lg:flex-row min-h-screen bg-gray-100'>
            <StudentSidebar />
            <div className='flex-1 flex flex-col'>
                <main className='flex-1 overflow-y-auto p-4 lg:p-6'>
                    <StudentMobileHeader />
                    {children}
                </main>
            </div>
        </div>
    );
}
