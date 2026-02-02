"use client"

import { motion } from "framer-motion";

const TestAnimation = () => {
    return (
        <>
            <div className="h-full flex justify-center items-center">
                <motion.div className="h-96 rounded bg-red-500 w-96"
                    initial={{ x: -100 }}
                    animate={{ x: 100 }}
                ></motion.div>
            </div>
        </>
    )
}

export default TestAnimation;