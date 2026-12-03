'use client'
import { useAuthStore } from "@/features/auth/authStore";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import Link from "next/dist/client/link";

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
    const pathName = usePathname();
    const { user, logout } = useAuthStore();

    return (
        <div>

        </div>
    )
}

export function StudentSidebar() {
    return (
        <>

            <div className="hidden lg:block w-64 bg-white border-r border-gray-200 h-screen sticky top-0">
                <SidebarContent />
            </div>

        </>
    )
}

export function StudentMobileHeader() {
    const { user } = useAuthStore();
    const [open, set0pen] = useState(false)

    return (
        <header className="lg:hidden sticky top-0 z-40 w-full border-b bg-white">
            <div className="flex h-16 items-center justify-between px-4">

                <Sheet open={open} onOpenChange={set0pen}>
                    <SheetTrigger asChild>
                        <Button variant='ghost' size='icon' className="lg:hidden">
                            <Menu className="h-6 w-6" />
                            <span className="sr-only">
                                Toggle menu
                            </span>
                        </Button>
                    </SheetTrigger>

                    <SheetContent side='left' className="w-64 p-0'>
                        <SidebarContent onNavigate={() => set0pen(false)} />
                    </SheetContent>
                </Sheet>

                <Link href="/" className='flex items-center space-x-2 hover:opacity-80 transition-opacity'>
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">
                            LearnHub
                        </span>
                    </div></Link>

                <div className='flex items-center space-x-2'>
                    <div className='w-8 h-8 bg-linear-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold text-sm'>

                    </div>

                </div>

            </div >
        </header >
    )
}