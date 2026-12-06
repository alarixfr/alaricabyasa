'use client';

import { useEffect, useState } from "react";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

const birthday = {
    year: 2011,
    month: 4,
    day: 13,
};

export default function Age() {
    const [age, setAge] = useState<number | null>(null);
    const [preciseAge, setPreciseAge] = useState<string | null>(null);

    useEffect(() => {
        const updateAge = () => {
            const now = new Date();

            const birthdayThisYear = new Date(
                now.getFullYear(),
                birthday.month - 1,
                birthday.day
            );

            const lastBirthday =
                now >= birthdayThisYear
                    ? birthdayThisYear
                    : new Date(
                          now.getFullYear() - 1,
                          birthday.month - 1,
                          birthday.day
                      );
            
            const nextBirthday = new Date(
                lastBirthday.getFullYear() + 1,
                birthday.month - 1,
                birthday.day
            );

            const wholeAge = lastBirthday.getFullYear() - birthday.year;

            const elapsed = now.getTime() - lastBirthday.getTime();
            const yearDuration = nextBirthday.getTime() - lastBirthday.getTime();

            const decimalAge = wholeAge + elapsed / yearDuration;

            setAge(wholeAge);
            setPreciseAge(decimalAge.toFixed(8));
        };

        updateAge();

        const interval = setInterval(updateAge, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger>
                    <span className="cursor-help underline underline-offset-4">
                        {age === null ? '...' : age} y/o student
                    </span>
                </TooltipTrigger>

                <TooltipContent>
                    <p className="font-mono">
                        {preciseAge === null ? '...' : preciseAge} years old (as of now)
                    </p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}