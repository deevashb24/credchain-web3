'use client';

import { use } from 'react';
import ReputationMeter from '@/components/ReputationMeter';
import BadgeCard from '@/components/BadgeCard';
import GlassCard from '@/components/GlassCard';
import { Github, Twitter, Globe, MessageSquare, ThumbsUp, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock data generator for public profiles
const getMockProfile = (wallet: string) => ({
    name: `User ${wallet.slice(0, 6)}`,
    title: 'Fullstack Web3 Developer',
    bio: 'Building the future of decentralized identity. Enthusiast of ZK-proofs and EVM optimizations.',
    score: 84,
    github: 'github.com/web3dev',
    twitter: '@web3pioneer',
    website: 'web3pioneer.eth',
    badges: [
        { name: 'Solidity Pro', description: 'Verified smart contract expertise.', level: 'Expert', date: 'Oct 2025' },
        { name: 'Bridge Builder', description: 'Cross-chain protocol contributor.', level: 'Legend', date: 'Jan 2026' },
    ] as const,
    endorsements: [
        { from: '0x1234...5678', text: 'Incredible speed and code quality on the last DeFi project.', date: '2 days ago' },
        { from: '0xabcd...efgh', text: 'A deep understanding of security patterns.', date: '1 month ago' },
    ]
});

export default function PublicProfile({ params }: { params: Promise<{ wallet: string }> }) {
    const { wallet } = use(params);
    const profile = getMockProfile(wallet);

    return (
        <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                {/* Left Column: Core Identity and Meter */}
                <div className="lg:col-span-4 flex flex-col gap-8">
                    <GlassCard className="text-center py-12">
                        <div className="relative inline-block mb-6">
                            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent p-1 shadow-lg shadow-primary/20">
                                <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center overflow-hidden">
                                    <img src={`https://api.dicebear.com/7.x/identicon/svg?seed=${wallet}`} alt="Avatar" className="w-full h-full" />
                                </div>
                            </div>
                            <div className="absolute bottom-1 right-1 w-8 h-8 rounded-full bg-emerald-500 border-4 border-slate-950 flex items-center justify-center" title="Verified Professional">
                                <ShieldCheck className="w-4 h-4 text-white" />
                            </div>
                        </div>
                        <h1 className="text-3xl font-black text-white">{profile.name}</h1>
                        <p className="text-primary font-bold mt-1 uppercase tracking-widest text-[10px]">{profile.title}</p>
                        <p className="text-muted text-sm mt-4 px-4">{profile.bio}</p>

                        <div className="flex items-center justify-center gap-4 mt-8">
                            <a href="#" className="p-2 rounded-lg glass hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
                            <a href="#" className="p-2 rounded-lg glass hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="p-2 rounded-lg glass hover:text-primary transition-colors"><Globe className="w-5 h-5" /></a>
                        </div>
                    </GlassCard>

                    <GlassCard className="flex flex-col items-center py-8">
                        <ReputationMeter score={profile.score} />
                        <div className="mt-6 text-center">
                            <p className="text-xs text-muted max-w-[200px]">Top 5% of developers in the CredChain ecosystem.</p>
                        </div>
                    </GlassCard>
                </div>

                {/* Right Column: Badges and Endorsements */}
                <div className="lg:col-span-8 flex flex-col gap-8">
                    <section>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-black text-white flex items-center gap-3">
                                <ShieldCheck className="w-6 h-6 text-primary" />
                                Verified Badges
                            </h2>
                            <span className="text-xs font-bold text-muted uppercase tracking-widest">{profile.badges.length} Items</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {profile.badges.map((badge, idx) => (
                                <BadgeCard key={idx} {...badge} mintDate={badge.date} />
                            ))}
                        </div>
                    </section>

                    <section>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-black text-white flex items-center gap-3">
                                <ThumbsUp className="w-6 h-6 text-accent" />
                                Community Endorsements
                            </h2>
                            <button className="text-xs font-bold text-primary hover:underline uppercase tracking-widest">Endorse User</button>
                        </div>
                        <div className="space-y-4">
                            {profile.endorsements.map((end, idx) => (
                                <GlassCard key={idx} className="p-6">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-mono text-[10px] text-muted">
                                                {end.from.slice(0, 4)}
                                            </div>
                                            <span className="text-xs font-mono text-white/50">{end.from}</span>
                                        </div>
                                        <span className="text-[10px] text-muted uppercase font-bold">{end.date}</span>
                                    </div>
                                    <div className="flex gap-4">
                                        <MessageSquare className="w-5 h-5 text-muted shrink-0 mt-1" />
                                        <p className="text-muted leading-relaxed text-sm italic">"{end.text}"</p>
                                    </div>
                                </GlassCard>
                            ))}
                        </div>
                    </section>
                </div>

            </div>
        </div>
    );
}
