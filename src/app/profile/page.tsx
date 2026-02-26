'use client';

import { usePrivy } from '@privy-io/react-auth';
import { useState, useEffect } from 'react';
import GlassCard from '@/components/GlassCard';
import { User, Briefcase, Globe, Github, Twitter, Save } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProfileBuilder() {
    const { user, authenticated, login } = usePrivy();
    const [profile, setProfile] = useState({
        name: '',
        bio: '',
        title: '',
        github: '',
        twitter: '',
        website: ''
    });

    useEffect(() => {
        if (user?.email?.address) {
            // Mock initial load
            setProfile(prev => ({ ...prev, name: user.email?.address?.split('@')[0] || '' }));
        }
    }, [user]);

    if (!authenticated) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center px-6">
                <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <User className="w-10 h-10 text-muted" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Connect Your Identity</h1>
                    <p className="text-muted max-w-md">You need to connect your wallet or social account to build your professional profile on CredChain.</p>
                </div>
                <button
                    onClick={login}
                    className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-bold glow-primary"
                >
                    Connect Now
                </button>
            </div>
        );
    }

    const handleSave = () => {
        alert('Profile updated on-chain! (Simulated)');
    };

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-8"
            >
                <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-white">Profile Builder</h1>
                        <p className="text-muted mt-2">Personalize your on-chain professional identity.</p>
                    </div>
                    <button
                        onClick={handleSave}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                        <Save className="w-4 h-4" />
                        Save Changes
                    </button>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 flex flex-col gap-6">
                        <GlassCard>
                            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <User className="w-5 h-5 text-primary" />
                                Basic Information
                            </h2>
                            <div className="grid grid-cols-1 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted">Full Name</label>
                                    <input
                                        type="text"
                                        value={profile.name}
                                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                                        placeholder="Vitalik Buterin"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted">Professional Title</label>
                                    <input
                                        type="text"
                                        value={profile.title}
                                        onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                                        placeholder="Senior Smart Contract Engineer"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted">Bio</label>
                                    <textarea
                                        rows={4}
                                        value={profile.bio}
                                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors resize-none"
                                        placeholder="Tell the world about your Web3 journey..."
                                    />
                                </div>
                            </div>
                        </GlassCard>

                        <GlassCard>
                            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <Globe className="w-5 h-5 text-accent" />
                                Social Links
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-2">
                                        <Github className="w-3 h-3" /> GitHub
                                    </label>
                                    <input
                                        type="text"
                                        value={profile.github}
                                        onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                                        placeholder="github.com/profile"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-2">
                                        <Twitter className="w-3 h-3" /> Twitter
                                    </label>
                                    <input
                                        type="text"
                                        value={profile.twitter}
                                        onChange={(e) => setProfile({ ...profile, twitter: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                                        placeholder="@handle"
                                    />
                                </div>
                            </div>
                        </GlassCard>
                    </div>

                    <div className="space-y-6">
                        <GlassCard className="text-center">
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-white/10 mx-auto mb-4 flex items-center justify-center overflow-hidden">
                                <User className="w-12 h-12 text-white/50" />
                            </div>
                            <button className="text-xs font-bold text-primary hover:underline">Change Avatar</button>
                            <div className="mt-6 pt-6 border-t border-white/5">
                                <div className="text-xs text-muted mb-1">Wallet Address</div>
                                <div className="text-xs font-mono text-white truncate px-2">{user?.wallet?.address}</div>
                            </div>
                        </GlassCard>

                        <GlassCard>
                            <h3 className="font-bold text-white mb-4">Verification Level</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-muted">Wallet Connected</span>
                                    <span className="text-primary font-bold">Verified</span>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-muted">Email Verified</span>
                                    <span className={user?.email ? "text-primary font-bold" : "text-amber-500 font-bold"}>
                                        {user?.email ? "Verified" : "Pending"}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-muted">Discord Linked</span>
                                    <span className="text-muted">Optional</span>
                                </div>
                            </div>
                        </GlassCard>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
