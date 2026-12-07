import Image from 'next/image';
import Age from '@/components/Age';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import RetryImage from '@/components/RetryImage';
import ASCIIText from '@/components/ASCIIText';
import ScrollVelocity from '@/components/ScrollVelocity';

const statsBadge = 'https://github-readme-stats.hackclub.dev/api/wakatime?username=22561&api_domain=hackatime.hackclub.com&theme=aura_dark&custom_title=Hackatime+Stats&layout=compact&cache_seconds=0&langs_count=8';
const heatmapBadge = 'https://heatmap.shymike.dev/?id=22561&timezone=Asia/Jakarta';

export default function About() {
    return (
        <section
            className="w-[95%] md:w-[85%] lg:w-[75%] min-h-[50vh] p-4 flex flex-col lg:flex-row gap-4 md:gap-6 lg:gap-8 justify-center items-center lg:items-start border-x border-gray/20"
        >
            <div
                className="flex-2 flex flex-col w-full h-full"
            >
                <div
                    className="flex-1 w-full px-2"
                >
                    <div
                        className="relative w-full h-[220px] md:h-[360px] lg:h-[420px] overflow-hidden"
                    >
                        <ASCIIText
                            text="hello,"
                            asciiFontSize={8}
                            colors={["#ff6188","#fc9867","#ffd866"]}
                            textScale={1}
                            blocks={0.9}
                            waves={0.35}
                            waveSpeed={1}
                            chroma={1}
                            tilt={0.35}
                            hueShift={1}
                            scramble={0.6}
                            clickRipple={true}
                            idle
                            interactive
                            charset={" .'`^\",:;Il!i~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$"}
                            style={{
                                width: '100%',
                                height: '100%',
                                display: 'block',
                            }}
                        />
                    </div>
                </div>

                <div
                    className="flex-[9] w-full px-2 flex flex-col gap-3"
                >
                    <p>
                        i'm alaric abyasa, or you can call me alaric. i'm a <Age /> and a self-taught full-stack software engineer.
                    </p>

                    <p>
                        i love building things on the internet, this passion started since i was a 5-year-old kid who was fascinated by the internet and technology, since then i fell in love with coding and i began creating various projects, from a simple discord bot to complex fullstack app.
                    </p>

                    <p>
                        i started doing freelance work for roblox game development when i was 13 years old, and thats when i realized that i can make money by doing what i love, i also started doing business and making money online since then.
                    </p>
                    
                    <p>
                        and now i own an influencer agency and a mobile app software company, i work with big creators and top companies, and by utilizing my own skills and knowledge, i help my clients to grow their business and reach their goals.
                    </p>

                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger>
                                <RetryImage
                                    maxRetries={10}
                                    retryDelay={1000}
                                    src={heatmapBadge}
                                    alt="Hakatime heatmap"
                                    width={400}
                                    height={100}
                                    unoptimized
                                    className="w-full h-auto object-contain select-none mt-8"
                                />
                            </TooltipTrigger>

                            <TooltipContent>
                                <p
                                    className="font-mono"
                                >
                                    Hakatime heatmap!
                                </p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </div>
            </div>
            
            <div
                className="w-full min-w-0 flex-1 m-4 flex flex-col"
            >
                <div
                    className="border-4 flex flex-col justify-center items-center gap-4 px-4 py-8"
                >
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger>
                                <Image
                                    src="/pfp.png"
                                    alt="profile picture"
                                    width={200}
                                    height={200}
                                    className="rounded-xl border-6 border-white/20"
                                />
                            </TooltipTrigger>

                            <TooltipContent>
                                <p
                                    className="font-mono"
                                >
                                    pfp...
                                </p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>

                    <p
                        className="text-2xl"
                    >
                        Alaric Abyasa
                    </p>
                    
                    <p
                        className="text-sm italic"
                    >
                        as known as alarixfr, tapsynt, pltrxd, chemicao
                    </p>

                    <p>
                        🇮🇩 <Age /> @ Indonesia
                    </p>

                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger>
                                <RetryImage
                                    maxRetries={10}
                                    retryDelay={1000}
                                    src={statsBadge}
                                    alt="Hakatime stats"
                                    width={400}
                                    height={100}
                                    unoptimized
                                    className="w-full h-auto object-contain select-none"
                                />
                            </TooltipTrigger>

                            <TooltipContent>
                                <p
                                    className="font-mono"
                                >
                                    Hakatime stats!
                                </p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>

                    <a
                        href="/about"
                        className="text-xl margin-top-auto text-blue-500 hover:text-blue-700 transition-colors duration-200"
                    >
                        [read more about me (/about)]
                    </a>
                </div>
                
                <div className="mt-auto w-full pt-6">
                    <ScrollVelocity
                        texts={['Alaric', 'Abyasa']}
                        velocity={80}
                        skewWithVelocity={6}
                        scaleWithVelocity={0}
                        draggable
                        fontSize="clamp(3rem, 8vw, 6rem)"
                        fontWeight={800}
                        numCopies={6}
                        damping={50}
                        stiffness={400}
                        separator="✧"
                        fadeEdges
                        outlineAlternate
                        gap={24}
                        pauseOnHover={false}
                        className="custom-scroll-text py-2"
                    />
                </div>
            </div>
        </section>
    )
}