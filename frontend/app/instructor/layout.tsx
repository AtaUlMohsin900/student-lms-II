import { useAuthStore } from "@/features/auth/authStore";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect } from "react";




export function InstructorLayout({
    children,
}: {
    children: React.ReactNode

}) {
    const { user, isAuthenticated, authChecked } = useAuthStore();
    const router = useRouter();
    const pathName = usePathname();

    const isOnboardingPage = pathName === '/instructor/onboarding'
    useEffect(() => {
        if (isOnboardingPage) {
            return;
        }
        if (!authChecked) {
            return;
        }
        if (!isAuthenticated) {
            router.push('/login')
            return;
        }

    })
}

