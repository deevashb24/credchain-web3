import { ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
}

export default function GlassCard({ children, className, hover = true }: GlassCardProps) {
    return (
        <div
            className={cn(
                'glass-card rounded-2xl p-6 overflow-hidden relative group',
                hover && 'hover:scale-[1.01]',
                className
            )}
        >
            {/* Subtle shine effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-right from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            {children}
        </div>
    );
}
