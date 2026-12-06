'use client';

import Link from "next/link";
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Sun, Moon, Menu } from "lucide-react";
import MobileMenu  from "@/components/MobileMenu";

const navLinks = [
    { label: "[about]", href: "/about" },
    { label: "[projects]", href: "/projects" },
    { label: "[blog]", href: "/blog" },
    { label: "[guestbook]", href: "/guestbook" },
];
export { navLinks };

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <>
            <header
                className="fixed inset-x-0 top-0 z-50 grid grid-cols-2 items-center text-center w-full mx-auto px-8 md:px-32 lg:px-64 py-4 md:py-3 lg:py-4 bg-white/5 backdrop-blur-xl backdrop-saturate-150 border-b-1 border-gray/10"
            >
                <Link
                    href="/"
                    className="text-xl font-medium justify-self-start transition-colors duration-200 hover:text-gray-500 tracking-wide"
                >
                    alaricabyasa
                </Link>

                <nav
                    className="flex items-center justify-self-end justify-center text-center gap-2 md:gap-4 lg:gap-6"
                >
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium gap-3 transition-colors duration-200 hover:text-gray-500 tracking-wide hidden md:block"
                        >
                            {link.label}
                        </Link>
                    ))}

                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Toggle dark mode"
                        className="cursor-pointer justify-self-end rounded-full shadow-md border-2 border-gray-300 px-8 py-2.5"
                    >
                        <Moon className="h-6 w-6" />
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Toggle menu"
                        onClick={() => setIsMobileMenuOpen((open) => !open)}
                        className="cursor-pointer justify-self-end rounded-full shadow-md border-2 border-gray-300 px-8 py-2.5 md:hidden"
                    >
                        <Menu />
                    </Button>
                </nav>
            </header>

             {isMobileMenuOpen && (
                <MobileMenu
                    onClose={() => setIsMobileMenuOpen(false)}
                />
            )}
        </>
    )
}