import { TextScanner } from "@/components/TextScanner";
import { MonitorSmartphone, Server, Smartphone, Bot } from "lucide-react";

export default function TechStack() {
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
                className="flex-[3] w-full h-full min-h-[800px] px-2 flex flex-col gap-3"
            >
                <div
                    className="flex-[8] w-full h-full border-4 border-gray/20"
                >
                    
                </div>

                <div
                    className="flex-[1] grid grid-cols-4 gap-4 w-full h-full text-center border-4 border-gray/20 p-4"
                >
                    <div
                        className="flex flex-col justify-center items-center w-full h-full p-4 bg-blue-500 hover:bg-blue-400 transition-colors duration-200 gap-2"
                    >
                        <MonitorSmartphone className="h-8 w-8" />
                        <p
                            className="font-semibold text-xl"
                        >
                            Frontend Development
                        </p>
                    </div>

                    <div
                        className="flex flex-col justify-center items-center w-full h-full p-4 bg-yellow-500 hover:bg-yellow-400 transition-colors duration-200 gap-2"
                    >
                        <Server className="h-8 w-8" />
                        <p
                            className="font-semibold text-xl"
                        >
                            Backend Development
                        </p>
                    </div>

                    <div
                        className="flex flex-col justify-center items-center w-full h-full p-4 bg-green-500 hover:bg-green-400 transition-colors duration-200 gap-2"
                    >
                        <Smartphone className="h-8 w-8" />
                        <p
                            className="font-semibold text-xl"
                        >
                            Mobile Development
                        </p>
                    </div>

                    <div
                        className="flex flex-col justify-center items-center w-full h-full p-4 bg-red-500 hover:bg-red-400 transition-colors duration-200 gap-2"
                    >
                        <Bot className="h-8 w-8" />
                        <p
                            className="font-semibold text-xl"
                        >
                            Automation & AI
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}