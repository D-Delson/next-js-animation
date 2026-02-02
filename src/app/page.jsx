"use client"

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const Homepage = () => {
  return (
    <>
      <motion.div
        className="h-full"
        initial={{ y: "-200vh" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1 }}
      >
        <div className="h-full flex flex-col lg:flex-row sm:px-8 md:px-16 lg:px-24 xl:px-48">
          {/* Image */}
          <div className="h-1/2 lg:h-full lg:w-1/2 relative">
            <Image src={"/hero.png"} alt="hero" fill className="object-contain" />
          </div>

          {/* Text */}

          <div className="h-1/2 lg:h-full lg:w-1/2 flex flex-col gap-8 items-center justify-center ">

            {/* Title */}

            <h1 className="text-4xl md:text-5xl font-bold">I design distraction-free websites that put usability first.</h1>

            {/* DESCRIPTION */}

            <p className="md:text-lg">I’m Delson, a full-stack developer focused on building clean, functional websites
              that help users move smoothly from intention to action. I work end-to-end—from design to deployment—keeping
              things simple, efficient, and user-centered.</p>

            {/* Buttons */}

            <div className="flex gap-4 w-full">

              <Link href="/portfolio">
                <button
                  className="p-4 ring-1 ring-black rounded-lg bg-black text-white hover:bg-white hover:text-black duration-500">
                  View My Work
                </button>
              </Link>

              <Link href={"/contact"}>
                <button className="p-4 ring-1 ring-black rounded-lg hover:bg-black hover:text-white duration-500">
                  Contact Me
                </button>

              </Link>

            </div>

          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Homepage;
