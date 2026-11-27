import { useAuthStore } from "@/features/auth/authStore";
import { useRouter } from "next/navigation";
import React from "react";




export function InstructorLayout({
    children, 
}:{
    children:React.ReactNode

}){
    const {user, isAthenticated, authChecked} = useAuthStore();
    const router = useRouter()
    const pathName = usePathname()
} 

