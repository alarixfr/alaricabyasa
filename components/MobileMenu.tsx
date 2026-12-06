'use client';

import { useState } from "react";
import { navLinks } from "@/components/Navbar";
import Link from "next/link";

type MobileMenuProps = {
    onClose: () => void;
}

export default function MobileMenu({ onClose }: MobileMenuProps) {
    const [isClosing, setIsClosing] = useState(false);

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(onClose, 400);
    }

    return (
        <div
            onClick={handleClose}
            className={`fixed inset-0 z-[100] bg-black/60 w-screen h-screen ${
                isClosing
                    ? 'animate-out fade-out duration-400 ease-in-out'
                    : 'animate-in fade-in duration-400 ease-in-out'
            }`}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className={`absolute inset-0 z-50 bg-white w-screen h-[30vh] rounded-b-2xl border-b-6 border-gray/10 backdrop-blur-xl backdrop-saturate-150 ${
                    isClosing
                        ? 'animate-out slide-out-to-top duration-300 ease-in-out'
                        : 'animate-in slide-in-from-top duration-300 ease-in-out'
                }`}
            >
                <nav
                    className="flex flex-col items-center justify-between text-center h-full py-8"
                >
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={handleClose}
                            className="text-2xl font-medium gap-3 transition-colors duration-200 hover:text-gray-500 tracking-wide block"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </div>
    )
}