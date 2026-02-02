"use client"

import { useRef } from "react"
import { motion, useScroll } from "framer-motion"

import Brain from "@/components/brain"

export default function About() {

    const skills = [
        "Python", "Django", "Django REST framework", "JavaScript", "TypeScript", "React JS",
        "Next JS", "Nest JS", "HTML", "CSS", "Tailwind CSS", "Docker", "AWS", "PostgreSQL",
        "Mongo DB"
    ];

    const containerRef = useRef();
    const { scrollYProgress } = useScroll({ container: containerRef });

    return (
        <>
            <motion.div
                className="h-full"
                initial={{ y: "-200vh" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1 }}
            >

                {/* container */}
                <div className="h-full overflow-scroll lg:flex" ref={containerRef}>

                    {/* TEXT container */}

                    <div className="p-4 sm:p-8 md:p-16 lg:p-24 xl:p-48 flex flex-col gap-24 md:gap-32 lg:gap-42 xg:gap-64 w-full xl:w-1/2">

                        {/* Biography */}
                        <div className="flex flex-col gap-12">
                            {/* title */}
                            <h1 className="font-bold text-4xl">Delson</h1>
                            {/* description */}
                            <p className="text-lg">I’m a Full Stack Developer from Chennai with 2+ years of experience building
                                real-world web applications. With a Bachelor’s in Engineering (CSE – AI & ML), I’ve
                                delivered 3+ freelance projects and worked on 10+ industry projects, helping businesses
                                turn ideas into functional websites.</p>
                            {/* quote */}
                            <span className="italic">Design with purpose, code with care.</span>
                        </div>

                        {/* Skills */}
                        <div className="flex flex-col gap-12">
                            {/* title */}
                            <h1 className="font-bold text-2xl">Skills</h1>
                            {/* list */}
                            <div className="flex flex-wrap gap-4">

                                {skills.map((skill, index) => (
                                    <div
                                        key={index}
                                        className="rounded p-2 text-sm cursor-pointer bg-black text-white hover:bg-white hover:text-black transition duration-300"
                                    >
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Experiance */}
                        <div className="flex flex-col gap-12">
                            {/* title */}
                            <h1 className="font-bold text-2xl">Experiance</h1>
                            {/* Experiance list */}
                            <div>
                                {/* experiance list item */}
                                <div className="flex justify-between h-48">
                                    {/* left */}
                                    <div className="w-1/3">
                                        <div className="bg-white p-3 font-semibold rounded-b-lg rounded-s-lg">Software developer</div>
                                        <div className="p-3 italic text-sm">Developed Industry Ready Software</div>
                                        <div className="p-3 text-red-400 text-sm font-semibold">2024 - 2025</div>
                                        <div className="p-1 rounded bg-white w-fit">Cyces Innovation Laps LLP</div>
                                    </div>
                                    {/* center */}
                                    <div className="w-1/6">
                                        {/* line */}
                                        <div className="w-1 bg-gray-600 h-full rounded relative">
                                            {/* circle */}
                                            <div className="absolute w-5 h-5 rounded-full ring-4 ring-red-400 bg-white -left-2"></div>
                                        </div>
                                    </div>
                                    {/* right */}
                                    <div className="w-1/3"></div>
                                </div>

                                {/* experiance list item */}
                                <div className="flex justify-between h-48">
                                    {/* left */}
                                    <div className="w-1/3">

                                    </div>
                                    {/* center */}
                                    <div className="w-1/6">
                                        {/* line */}
                                        <div className="w-1 bg-gray-600 h-full rounded relative">
                                            {/* circle */}
                                            <div className="absolute w-5 h-5 rounded-full ring-4 ring-red-400 bg-white -left-2"></div>
                                        </div>
                                    </div>
                                    {/* right */}
                                    <div className="w-1/3">
                                        <div className="bg-white p-3 font-semibold rounded-b-lg rounded-s-lg">Frontend Dev Intern</div>
                                        <div className="p-3 italic text-sm">Developed Websites using html, css, JavaScript</div>
                                        <div className="p-3 text-red-400 text-sm font-semibold">2022-2022</div>
                                        <div className="p-1 rounded bg-white w-fit">AK Info Park</div></div>
                                </div>


                                {/* experiance list item */}
                                <div className="flex justify-between h-48">
                                    {/* left */}
                                    <div className="w-1/3">
                                        <div className="bg-white p-3 font-semibold rounded-b-lg rounded-s-lg">Student</div>
                                        <div className="p-3 italic text-sm">Completed a 4-year Engineering course in Computer Science with a specialization in AI & ML</div>
                                        <div className="p-3 text-red-400 text-sm font-semibold">2020 - 2024</div>
                                        <div className="p-1 rounded bg-white w-fit">Annamalai University</div>
                                    </div>
                                    {/* center */}
                                    <div className="w-1/6">
                                        {/* line */}
                                        <div className="w-1 bg-gray-600 h-full rounded relative">
                                            {/* circle */}
                                            <div className="absolute w-5 h-5 rounded-full ring-4 ring-red-400 bg-white -left-2"></div>
                                        </div>
                                    </div>
                                    {/* right */}
                                    <div className="w-1/3"></div>
                                </div>





                            </div>
                        </div>

                    </div>

                    {/* SVG container */}
                    <div className="hidden lg:block w-1/3 xl:w-1/2 sticky top-0">
                        <Brain scrollYProgress={scrollYProgress} />
                    </div>

                </div>
            </motion.div>
        </>
    )
}