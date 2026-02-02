"use client"

import { motion } from "framer-motion"

import { useState } from "react"

import Link from "next/link"
import Image from "next/image"

import NavLink from "./NavLink"


const links = [
    { href: "/", title: "home" },
    { href: "/about", title: "About" },
    { href: "/portfolio", title: "Portfolio" },
    { href: "/contact", title: "Contact" },
]

export const NavBar = () => {

    const [open, setOpen] = useState(false);

    // burgar animation config

    const topVariants = {
        closed: {
            rotate: 0,
        },
        opened: {
            rotate: 45,
            backgroundColor: "rgb(255,255,255)",
        },
    };
    const centerVariants = {
        closed: {
            opacity: 1,
        },
        opened: {
            opacity: 0,
        },
    };

    const bottomVariants = {
        closed: {
            rotate: 0,
        },
        opened: {
            rotate: -45,
            backgroundColor: "rgb(255,255,255)",
        },
    };

    const listVariants = {
        closed: {
            x: "100vw"
        },
        opened: {
            x: 0
        }
    }

    return (
        <>
            <nav className="h-full flex items-center justify-between px-4 sm:px-8 md:px-16 lg:px-24 xl:px-48">

                {/* links for medium size and above */}
                <div className="hidden md:flex gap-8 capitalize">
                    {
                        links.map(
                            (link) => {
                                return <NavLink key={link.href} link={link} />
                                // return <Link href={link.href} key={link.href}>{link.title}</Link>
                            }
                        )
                    }
                </div>

                {/* Logo for sm */}
                <div className="md:hidden lg:flex justify-center">
                    <Link
                        href="/"
                        className="text-sm bg-black p-1 rounded-md font-semibold flex items-center justify-center"
                    >
                        <span className="text-white mr-1">Delson</span>
                        <span className="w-12 h-8 rounded bg-white flex items-center justify-center">.dev</span>
                    </Link>
                </div>

                {/* social links md-xl */}

                <div className="hidden md:flex gap-4">
                    <Link href="https://github.com/D-Delson" target="_blank">
                        <Image src="/github.png" height={24} width={24} alt="github" />
                    </Link>
                    <Link href="https://www.linkedin.com/in/delson15/" target="_blank">
                        <Image src="/linkedin.png" height={24} width={24} alt="linkedin" />
                    </Link>
                    <Link href="https://www.upwork.com/freelancers/~011c6e6ce5edeab773" target="_blank">
                        <Image src="/upwork.png" height={30} width={24} alt="upwork" />
                    </Link>
                </div>

                {/* RESPONSIVE MENU */}
                <div className="md:hidden">
                    <button className="h-10 flex flex-col  justify-between z-50 relative" onClick={() => { setOpen(!open) }}>
                        <motion.div variants={topVariants} animate={open ? "opened" : "closed"} className="w-10 h-1 bg-black origin-left"></motion.div>
                        <motion.div variants={centerVariants} animate={open ? "opened" : "closed"} className="w-10 h-1 bg-black"></motion.div>
                        <motion.div variants={bottomVariants} animate={open ? "opened" : "closed"} className="w-10 h-1 bg-black origin-left"></motion.div>
                    </button>

                    {/* MENU ITEMS */}

                    {
                        open &&
                        <motion.div
                            variants={listVariants}
                            initial="closed"
                            animate="opened"
                            className="absolute top-0 left-0 bg-black w-full h-full text-white flex flex-col items-center justify-center gap-8 text-4xl capitalize z-40">

                            {links.map(
                                (link) => {
                                    return (
                                        <Link href={link.href} key={link.href}>{link.title}</Link>
                                    )
                                }
                            )}

                        </motion.div>
                    }




                </div>

            </nav>
        </>
    )
}