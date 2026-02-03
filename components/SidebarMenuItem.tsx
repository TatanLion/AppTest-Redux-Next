"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { JSX } from "react";

interface SidebarMenuItemProps {
    path: string;
    icon: JSX.Element;
    title: string;
    subtitle: string;
}

const SidebarMenuItem = ({ path, icon, title, subtitle }: SidebarMenuItemProps) => {

    const pathName = usePathname();
    // console.log(pathName);

    return (
        <Link href={path} className={`flex flex-row items-center gap-4 p-3 rounded-lg hover:bg-slate-800 transition-colors ${pathName === path ? 'bg-blue-900' : ''}`}>
            <div>
                {icon}
            </div>
            <div className="flex flex-col">
                <span className="text-md text-slate-300 font-bold leading-5">{title}</span>
                <span className="text-xs text-slate-500 hidden md:block">{subtitle}</span>
            </div>
        </Link>
    )
}


export default SidebarMenuItem