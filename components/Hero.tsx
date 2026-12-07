'use client';

import { useState, useEffect } from 'react';
import ShapeGrid from '@/components/bg/ShapeGrid';

export default function Hero() {
    const [time, setTime] = useState('');

    useEffect(() => {
        const updateTime = () => {
            setTime(
                new Intl.DateTimeFormat('en-US', {
                    timeZone: 'Asia/Jakarta',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: true,
                }).format(new Date())
            );
        };

        updateTime();
        const interval = setInterval(updateTime, 1000 * 60);
    
        return () => clearInterval(interval);
    }, [])

    return (
        <section
            className="relative h-screen w-screen overflow-hidden bg-black"
        >
            <ShapeGrid
                dpr={1}
                style={{ width: "100%", height: "100%" }}
                shape="square"
                direction="diagonal"
                lineColor="#2a2734"
                hoverColor="#ffffff"
                hoverFillColor="#ffffff"
                fillOpacity={0.15}
                cellSize={40}
                speed={0.15}
                tiltX={0}
                tiltY={0}
                rainbow={true}
                lineWidth={1}
                radius={1.5}
                trail={0.6}
                glow={0.35}
                twinkle={1}
                fade={1}
                clickCascade
                intro
            />

            <div className="absolute inset-0 z-10 flex flex-col justify-center items-start gap-64 select-none">
                <div>
                    <h1
                        className="text-2xl md:text-3xl lg:text-4xl px-8 md:px-32 lg:px-64"
                    >
                        Hey, i'm Alaric 👋
                    </h1>

                    <p
                        className="max-w-5xl text-sm md:text-md lg:text-lg px-8 md:px-32 lg:px-64"
                    >
                        i am a self-taught software engineer with experience in full-stack development, specializing in building web applications, automations and mobile app development.
                    </p>
                </div>

                <div
                    className="self-center md:self-center lg:self-end max-w-3xl lg:max-w-5xl text-sm md:text-md lg:text-lg text-gray-200 text-center md:text-center lg:text-right px-8 md:px-32 lg:px-64"
                >
                    <p>
                        just a curious boy who fell down deep into the technology rabbit hole, and now i am here to share my journey and experiences with the world.
                    </p>
                </div>
            </div>

            <div
                className="absolute inset-0 z-20 flex flex-row justify-between items-end text-gray-400 text-sm px-8 md:px-32 lg:px-64 pb-20 select-none"
            >
                <a
                    href="https://time.is/Jakarta"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gray-500 transition-colors duration-200"
                >
                    [{time}]
                </a>
                <a
                    href="/"
                    target="_self"
                    rel="noopener noreferrer"
                    className="hover:text-gray-500 transition-colors duration-200"
                >
                    alaricabyasa.com
                </a>
            </div>
        </section>
    )
}