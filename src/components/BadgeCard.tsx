'use client';

import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

interface BadgeCardProps {
    name: string;
    description: string;
    level: 'Novice' | 'Pro' | 'Expert' | 'Legend';
    mintDate?: string;
}

const levelColors = {
    Novice: 'text-blue-400 border-blue-400/30',
    Pro: 'text-emerald-400 border-emerald-400/30',
    Expert: 'text-purple-400 border-purple-400/30',
    Legend: 'text-amber-400 border-amber-400/30',
};

export default function BadgeCard({ name, description, level, mintDate }: BadgeCardProps) {
    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative group p-4 rounded-xl glass-card border-white/5 flex flex-col items-center text-center gap-3 cursor-pointer"
        >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center bg-white/5 border-2 ${levelColors[level]} shadow-lg`}>
                <Award className="w-8 h-8" />
            </div>

            <div>
                <h3 className="font-bold text-white group-hover:text-primary transition-colors">{name}</h3>
                <p className="text-xs text-muted mt-1">{description}</p>
            </div>

            <div className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 border ${levelColors[level]}`}>
                {level}
            </div>

            {mintDate && (
                <p className="text-[9px] text-muted-foreground/50 mt-auto pt-2">
                    Minted {mintDate}
                </p>
            )}

            {/* Glossy overlay effect */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        </motion.div>
    );
}
