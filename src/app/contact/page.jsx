"use client"

import { motion } from "framer-motion";

const Contact = () => {

    const text = "Say Hello";
    return (
        <>
            <motion.div
                className="h-full"
                initial={{ y: "-200vh" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1 }}
            >

                <div className="h-full flex flex-col lg:flex-row px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48">
                    {/* Text Screen */}
                    <div className="h-1/2 lg:h-full lg:w-1/2 flex items-center justify-center text-6xl">
                        <div>
                            {text.split("").map((letter, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 1 }}
                                    animate={{ opacity: 0 }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        delay: index * 0.1,
                                    }}
                                >
                                    {letter}
                                </motion.span>
                            ))}
                            😊
                        </div>
                    </div>
                    {/* Form Screen */}
                    <div className="flex flex-col gap-8 justify-center ">
                        <h1 className="text-4xl font-bold">Email</h1>
                        <p>delson150203@gmail.com</p>
                    </div>

                </div>
            </motion.div>
        </>
    )
}

export default Contact;