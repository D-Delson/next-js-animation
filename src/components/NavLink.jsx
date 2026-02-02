"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({ link }) => {

    const pathName = usePathname();

    return (
        <Link href={link.href} className={pathName === link.href ? "bg-black text-white rounded p-1" : "bg-inherit"}>{link.title}</Link>
    )
}

export default NavLink;