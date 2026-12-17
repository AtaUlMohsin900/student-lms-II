"use client";
import { useAuthStore } from "@/features/auth/authStore";
import { Menu, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import Link from "next/link";

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    localStorage.removeItem("token");
    onNavigate?.();
    router.push("/");
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-gray-200 shrink-0">
        <Link
          href="/"
          className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">L</span>
          </div>

          <div>
            <h1 className="font-semibold text-gray-900">LearnHub</h1>
            <p className="text-sm text-gray-500">Student Portal</p>
          </div>
        </Link>
      </div>

      <div className="p-6 border-b border-gray-200 shrink-0">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user?.name}
            </p>
            <p className="text-sm text-gray-500 truncate">{user?.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function StudentSidebar() {
  return (
    <aside className="hidden lg:flex h-screen w-64 shrink-0 sticky top-0 border-r border-gray-200 bg-white">
      <SidebarContent />
    </aside>
  );
}
export function StudentMobileHeader() {
  const { user } = useAuthStore();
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

        <div className="p-6 border-b border-gray-200 shrink-0">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 Otext-blue-600" />
            </div>
            <div className="flx-1 min-w-0">
              <p className="text-sm font-medium Otext-gray-900 truncate">
                {user?.name}
              </p>
              <p className="text-sm [text-gray-500 truncate">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
