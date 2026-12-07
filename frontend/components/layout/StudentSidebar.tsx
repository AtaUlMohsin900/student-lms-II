'use client'
import { useAuthStore } from "@/features/auth/authStore";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import Link from "next/link";



function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
    const pathname = usePathname();
    const { user, logout } = useAuthStore();

    const handleLogout = () => {
        logout();
        localStorage.removeItem('token');
        window.location.href = '/'

        return (
            <div className='flex flex-col h-full'>
                <div className='p-6 border-b border-gray-200 shrink-0'>
                    <Link>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className='flex flex-col h-full p-4'>
            <Link
                href="/"
                onClick={onNavigate}
                className='flex items-center space-x-2 mb-6 hover:opacity-80 transition-opacity'
            >
                <div className='w-8  h-8 bg-blue-600 rounded-lg flex items-center justify-center'>
                    <span className='text-white font-bold'>L</span>

                </div>
            </Link>
            <span className='font-bold text-gray-900'>LearnHub</span>


            <div className='flex items-center space-x-2'>
                <div className='w-8 h-8 bg-linear-to-br from-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm'>

                    {user?.name?.charAt(0).toUpperCase() || "S"}
                </div>
                <span className='text-sm font-medium Otext-gray-900 hidden sm:block'>
                    {user?.name}
                </span>
                <div className='border-t pt-4 mt-4'>
                    <p className='text-sm text-gray-500 mb-2'>
                        Signed in as <span className='font-medium text-gray-900'>{user?.name}</span>
                    </p>
                    <Button
                        variant='outline'
                        className='w-full'
                        onClick={() => {
                            logout();
                            onNavigate?.();
                        }}
                    >
                        Logout
                    </Button>
                </div>
            </div>
            );
}

            export function StudentSidebar() {
    return (
            <div className='hidden lg:block w-64 bg-white border-r border-gray-200 h-screen sticky top-0'>
                <SidebarContent />
            </div>
            );
}

            export function StudentMobileHeader() {
    const {user} = useAuthStore();
            const [open, setOpen] = useState(false);

            return (
            <header className="lg:hidden sticky top-0 z-40 w-full border-b bg-white">
                <div className="flex h-16 items-center justify-between px-4">
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>

                        <SheetContent side="left" className="w-64 p-0">
                            <SidebarContent onNavigate={() => setOpen(false)} />
                        </SheetContent>
                    </Sheet>

                    <Link
                        href="/"
                        className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
                    >
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold">L</span>
                        </div>
                        <span className="font-bold text-gray-900">LearnHub</span>
                    </Link>

                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                            {user?.name?.charAt(0).toUpperCase() || 'S'}
                        </div>
                        <span className="text-sm font-medium text-gray-900 hidden sm:block">
                            {user?.name}
                        </span>
                    </div>
                </div>
            </header>
            );
}