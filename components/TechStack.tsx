'use client';

import { useState } from "react"; 
import { TextScanner } from "@/components/TextScanner";
import { MonitorSmartphone, Server, Smartphone, Bot } from "lucide-react";

const techStack = [
    {
        name: "Frontend Development",
        icon: <MonitorSmartphone className="h-8 w-8" />,
        color: "bg-blue-500 hover:bg-blue-400",
        description: "Building responsive and interactive user interfaces using modern frontend technologies. Specializing in creating seamless user experiences.",
    },
    {
        name: "Backend Development",
        icon: <Server className="h-8 w-8" />,
        color: "bg-green-500 hover:bg-green-400",
        description: "Building robust and scalable server-side applications and APIs. Ensuring security and efficiency in data handling and processing.",
    },
    {
        name: "Mobile Development",
        icon: <Smartphone className="h-8 w-8" />,
        color: "bg-yellow-500 hover:bg-yellow-400",
        description: "Creating mobile applications for iOS platform. Delivering high-performance and user-friendly mobile experiences.",
    },
    {
        name: "Automation & AI",
        icon: <Bot className="h-8 w-8" />,
        color: "bg-red-500 hover:bg-red-400",
        description: "Developing high-performance automation scripts with AI integration. Automating repetitive tasks and cutting down cost for businesses."
    },
];

export default function TechStack() {
    const [selectedTech, setSelectedTech] = useState(techStack[0]);

    return (
        <section
            className="w-[95%] md:w-[85%] lg:w-[75%] min-h-[50vh] p-4 flex flex-col lg:flex-row gap-4 md:gap-6 lg:gap-8 justify-center items-center lg:items-start border-x border-gray/20"
        >
            <div
                className="flex-1 flex flex-col w-full h-full"
            >
                <div
                    className="w-full min-w-0 flex flex-col justify-center items-start gap-6"
                >
                    <div
                        className="flex flex-col justify-center items-start gap-4 border-b-2 border-gray/20 pb-6"
                    >
                        <TextScanner
                            text="Arsenal"
                            accentColor="var(--color-blue-500)"
                            className="text-9xl text-center font-extrabold select-none"
                        />
                        <p
                            className="text-xl"
                        >
                            my skills and tech stack that i use to build softwares and applications.
                        </p>
                    </div>

                    <div>
                        <div
                            className="flex flex-col border-4 border-gray/20 p-4 gap-2"
                        >
                            <p
                                className="font-semibold text-lg"
                            >
                                my principles on coding
                            </p>

                            <p
                                className="text-md"
                            >
                                project aren't just a piece a tool, its an expression of creativity and problem-solving. every feature must serve a purpose to the overall user experience, every detail must be considered on every aspect of the user side. this way we can ship a piece of beautifully crafted digital art.
                            </p>
                        </div>

                        <div
                            className="flex flex-col border-4 border-gray/20 p-4 gap-2 mt-4"
                        >
                            <p
                                className="font-semibold text-lg italic"
                            >
                                "A jack of all trades is a master of none, but oftentimes better than a master of one."
                            </p>

                            <p
                                className="text-md"
                            >
                                i believe in being adaptive and versatile in the world full of changes is a very valuable skill to have for every fullstack developer.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div
                className="flex-[4] w-full h-full min-h-[550px] px-2 flex flex-col gap-3"
            >
                <div
                    className="shrink-0 w-full h-[350px] min-h-[350px] border-4 border-gray/20 p-8 flex flex-col gap-4 justify-center items-center text-center"
                >
                    <div
                        key={selectedTech.name}
                        className="animate-in fade-in slide-in-from-top duration-800 ease-out flex flex-col justify-center items-center text-center gap-2"
                    >
                        <p
                            className="text-xl lg:text-2xl font-semibold"
                        >
                            {selectedTech.name}
                        </p>

                        <p
                            className="text-sm lg:text-md font-medium"
                        >
                            {selectedTech.description}
                        </p>
                    </div>
                </div>

                <div
                    className="shrink-0 grid grid-cols-4 grid-rows-1 gap-2 w-full h-[150px] min-h-[150px] text-center border-4 border-gray/20 p-2"
                >  
                    {techStack.map((tech, index) => (
                        <button
                            key={index}
                            onMouseEnter = {() => setSelectedTech(tech)}
                            className={`${tech.color} min-w-0 min-h-0 w-full h-full flex flex-col justify-center items-center gap-2 p-1 transition-colors duration-200`}
                        >
                            <span
                                className="shrink-0"
                            >
                                {tech.icon}
                            </span>

                            <p
                                className="font-medium text-xs lg:text-md"
                            >
                                {tech.name}
                            </p>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    )
}