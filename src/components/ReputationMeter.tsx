'use client';

import { motion } from 'framer-motion';

interface ReputationMeterProps {
    score: number;
}

export default function ReputationMeter({ score }: ReputationMeterProps) {
    const percentage = Math.min(Math.max(score, 0), 100);
    const rotation = (percentage / 100) * 180 - 90;

    return (
        <div className="relative w-64 h-32 flex flex-col items-center justify-end overflow-hidden">
            {/* Background Arc */}
            <div className="absolute bottom-0 w-64 h-64 border-[16px] border-white/5 rounded-full" />

            {/* Progress Arc */}
            <div
                className="absolute bottom-0 w-64 h-64 border-[16px] border-transparent rounded-full border-t-primary border-r-primary"
                style={{
                    transform: `rotate(${rotation}deg)`,
                    clipPath: 'polygon(50% 50%, 0 0, 100% 0, 100% 50%)',
                    transition: 'transform 1s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
            />

            {/* Decorative Glow */}
            <div className="absolute bottom-0 w-64 h-64 border-[16px] border-transparent rounded-full border-t-primary/20 border-r-primary/20 blur-md"
                style={{
                    transform: `rotate(${rotation}deg)`,
                    clipPath: 'polygon(50% 50%, 0 0, 100% 0, 100% 50%)',
                }}
            />

            {/* Score Text */}
            <div className="z-10 text-center mb-2">
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-black text-white block"
                >
                    {score}
                </motion.span>
                <span className="text-xs uppercase tracking-[0.2em] text-muted block font-bold">
                    Rep Score
                </span>
            </div>

            {/* Pointer/Needle placeholder or just center indicator */}
            <div className="absolute bottom-0 w-4 h-4 rounded-full bg-white shadow-lg z-20" />
        </div>
    );
}
