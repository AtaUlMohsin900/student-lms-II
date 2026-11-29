'use client';

import { useAuthStore } from "@/features/auth/authStore";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { INSTRUCTOR_PENDING_APPLICATION } from "@/constants";
import Link from "next/link";

export default function InstructorLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { user, isAuthenticated, authChecked } = useAuthStore();
    const router = useRouter();
    const pathName = usePathname();

    const isOnboardingPage = pathName === '/instructor/onboarding';

    useEffect(() => {
        if (isOnboardingPage) {
            return;
        }
        if (!authChecked) {
            return;
        }
        if (!isAuthenticated) {
            router.push('/login');
            return;
        }

        if (user && user.role !== 'instructor') {
            router.push('/login');
            return;
        }
    }, [authChecked, isAuthenticated, user, router, isOnboardingPage]);

    if (isAuthenticated && user && user.role === 'instructor' && user.status === 'pending') {
        return (
            <div className='min-h-screen flex items-center justify-center bg-gray-50 p-6'>
                <div className='max-w-xl w-full bg-white rounded-lg shadow-md p-8 text-center'>
                    <h1 className="text-2xl font-semibold text-gray-900 mb-4">
                        {INSTRUCTOR_PENDING_APPLICATION.TITLE}
                    </h1>
                    <p className='text-gray-600 mb-4'>
                        {INSTRUCTOR_PENDING_APPLICATION.MESSAGE}
                    </p>
                    <p className='text-gray-600 mb-6'>
                        {INSTRUCTOR_PENDING_APPLICATION.CONTACT_HINT}
                    </p>
                    <div className='flex items-center justify-center space-x-3'>
                        <Link href='/contact' className='px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors'>
                            {INSTRUCTOR_PENDING_APPLICATION.CONTACT_BTN}
                        </Link>
                        <button
                            type="button"
                            onClick={() => router.push('/')}
                            className='px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors'
                        >
                            {INSTRUCTOR_PENDING_APPLICATION.GO_HOME_BTN}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (isOnboardingPage) {
        return <>{children}</>;
    }

    if (!authChecked || !isAuthenticated || !user || user.role !== 'instructor') {
        return null;
    }

    return (
        <div className='flex flex-col lg:flex-row min-h-screen bg-gray-100'>
            <div className='flex-1 flex flex-col'>
                <main className='flex-1 overflow-y-auto p-4 lg:p-6'>
                    {children}
                </main>
            </div>
        </div>
    );
}
