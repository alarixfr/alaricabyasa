'use client';

import Image, { ImageProps } from 'next/image';
import { useState, useEffect } from 'react';

interface RetryImageProps extends Omit<ImageProps, 'src'>{
    src: string;
    maxRetries?: number;
    retryDelay?: number;
}

export default function RetryImage({
    src,
    alt,
    maxRetries = Infinity,
    retryDelay = 1000,
    ...props
}: RetryImageProps) {
    const [attempt, setAttempt] = useState(0);
    const [imageSrc, setImageSrc] = useState(src);

    useEffect(() => {
        setImageSrc(src);
        setAttempt(0);
    }, [src]);

    const handleError = () => {
        if (attempt >= maxRetries) return;

        setTimeout(() => {
            setImageSrc(
                `${src}${src.includes('?') ? '&' : '?'}retry=${Date.now()}`
            );
            setAttempt(prev => prev + 1);
        }, retryDelay);
    };

    return (
        <Image
            key={imageSrc}
            src={imageSrc}
            alt={alt}
            onError={handleError}
            {...props}
        />
    );
}