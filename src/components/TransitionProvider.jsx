"use client"

import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion"
import { NavBar } from "@/components/NavBar";


const TransitionProvider = ({ children }) => {

    const pathName = usePathname();
    return (
        <AnimatePresence mode="wait">

            <div key={pathName} className="w-screen h-screen bg-gradient-to-b from-slate-50 to-pink-100">

                <motion.div
                    className="h-screen w-screen bg-black fixed rounded-b-[100px] z-40"
                    animate={{ height: "0vh" }}
                    exit={{ height: "100vh" }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                />

                <motion.div
                    className="fixed m-auto top-0 bottom-0 left-0 right-0 text-white text-8xl cursor-default z-50 w-fit h-fit capitalize"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                    {pathName.substring(1)}
                </motion.div>

                <motion.div
                    className="h-screen w-screen bg-black fixed rounded-t-[100px] bottom-0 z-40"
                    initial={{ height: "140vh" }}
                    animate={{ height: "0vh", transition: { delay: 0.5 } }}
                />



                <div className="h-24">
                    <NavBar />
                </div>

                <div className="h-[calc(100vh-6rem)]">
                    {children}
                </div>

            </div>
        </AnimatePresence>
    )
}

export default TransitionProvider;