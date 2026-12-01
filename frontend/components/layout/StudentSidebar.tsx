import { useAuthStore } from "@/features/auth/authStore";
import { usePathname } from "next/navigation";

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