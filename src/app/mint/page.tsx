'use client';

import { useState } from 'react';
import GlassCard from '@/components/GlassCard';
import BadgeCard from '@/components/BadgeCard';
import { Award, Zap, Code, Shield, Search, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const availableBadges = [
    { id: 'fs-dev', name: 'Fullstack Professional', description: 'Mastery of frontend and backend systems.', level: 'Expert', icon: Code },
    { id: 'sc-audit', name: 'Security Auditor', description: 'Proven ability to secure smart contracts.', level: 'Legend', icon: Shield },
    { id: 'ux-web3', name: 'Web3 UX Pioneer', description: 'Designing seamless decentralized workflows.', level: 'Pro', icon: Zap },
    { id: 'eth-dev', name: 'Ethereum Core', description: 'Deep knowledge of EVM and protocol layers.', level: 'Expert', icon: Award },
];

export default function MintPage() {
    const [search, setSearch] = useState('');
    const [isMinting, setIsMinting] = useState<string | null>(null);
    const [minted, setMinted] = useState<string[]>([]);

    const handleMint = (id: string) => {
        setIsMinting(id);
        setTimeout(() => {
            setIsMinting(null);
            setMinted([...minted, id]);
        }, 3000);
    };

    return (
        <div className="max-w-6xl mx-auto px-6 py-12">
            <header className="mb-12">
                <h1 className="text-4xl font-black text-white mb-4">Mint Skill Badges</h1>
                <p className="text-muted text-lg">Validate your expertise on-chain through non-transferable skill NFTs.</p>
            </header>

            <div className="relative mb-12">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted w-5 h-5" />
                <input
                    type="text"
                    placeholder="Search skills (e.g., Solidity, React, Rust...)"
                    className="w-full glass bg-white/5 border-white/10 rounded-2xl py-4 pl-12 pr-6 text-white text-lg focus:border-primary focus:outline-none transition-all"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {availableBadges.filter(b => b.name.toLowerCase().includes(search.toLowerCase())).map((badge) => (
                    <GlassCard key={badge.id} className="flex flex-col items-center text-center p-8">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 mb-6 text-primary`}>
                            <badge.icon className="w-8 h-8" />
                        </div>
                        <h3 className="font-bold text-lg text-white mb-2">{badge.name}</h3>
                        <p className="text-sm text-muted mb-6">{badge.description}</p>

                        <button
                            disabled={isMinting !== null || minted.includes(badge.id)}
                            onClick={() => handleMint(badge.id)}
                            className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${minted.includes(badge.id)
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 cursor-default'
                                : 'bg-primary text-primary-foreground hover:scale-[1.02] shadow-lg shadow-primary/20'
                                }`}
                        >
                            {isMinting === badge.id ? (
                                <>
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                                    />
                                    Minting...
                                </>
                            ) : minted.includes(badge.id) ? (
                                <>
                                    <CheckCircle2 className="w-4 h-4" />
                                    Verified
                                </>
                            ) : (
                                'Mint Badge'
                            )}
                        </button>
                    </GlassCard>
                ))}
            </div>

            <AnimatePresence>
                {isMinting && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm"
                    >
                        <div className="text-center">
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="w-32 h-32 rounded-3xl glass border-primary/30 flex items-center justify-center mx-auto mb-6"
                            >
                                <Award className="w-16 h-16 text-primary" />
                            </motion.div>
                            <h2 className="text-2xl font-black text-white glow-primary-text">Verifying On-Chain...</h2>
                            <p className="text-muted mt-2">Writing attestation to the reputation layer</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// I need to update BadgeCard.tsx to export default and use it correctly elsewhere if needed, 
// for now it's default exported and I imported it wrong in the head of this file (not used yet though)
