import Age from '@/components/Age';

export default function About() {
    return (
        <section
            className="w-[95%] md:w-[85%] lg:w-[75%] min-h-[50vh] p-4 flex flex-row justify-center items-center border-x border-gray/20"
        >
            <div
                className="flex flex-col md:flex-column w-full h-full bg-red-500"
            >
                <div
                    className="flex-1 w-full pt-8 px-2"
                >
                    <h1
                        className="text-4xl md:text-5xl font-light text-left tracking-wide"
                    >
                        hello,
                    </h1>
                </div>

                <div
                    className="flex-[9] w-full px-2"
                >
                    <p>
                        i'm alaric abyasa, or you can call me alaric. i'm a <Age /> and a self-taught full-stack software engineer. 
                    </p>
                </div>
            </div>

            <div>
                
            </div>
        </section>
    )
}