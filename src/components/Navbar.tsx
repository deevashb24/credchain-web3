'use client';

import { usePrivy } from '@privy-io/react-auth';
import Link from 'next/link';
import { ShieldCheck, User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const { login, logout, authenticated, user } = usePrivy();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-2xl border-white/10">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
                        <ShieldCheck className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-black text-xl tracking-tight text-white group-hover:text-primary transition-colors">
                        Cred<span className="text-primary">Chain</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/" className="text-sm font-medium text-muted hover:text-white transition-colors">Home</Link>
                    <Link href="/mint" className="text-sm font-medium text-muted hover:text-white transition-colors">Mint Badges</Link>
                    {authenticated && (
                        <Link href="/profile" className="text-sm font-medium text-muted hover:text-white transition-colors">Dashboard</Link>
                    )}
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <button
                        onClick={authenticated ? logout : login}
                        className="px-5 py-2 rounded-xl text-sm font-bold transition-all glass hover:bg-white/5 border-white/10 text-white"
                    >
                        {authenticated ? 'Disconnect' : 'Connect Wallet'}
                    </button>

                    {authenticated && (
                        <Link href={`/p/${user?.wallet?.address}`}>
                            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-primary transition-all">
                                <User className="w-5 h-5 text-primary" />
                            </div>
                        </Link>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 10 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-24 left-6 right-6 md:hidden glass rounded-2xl p-6 flex flex-col gap-4 border-white/10"
                    >
                        <Link href="/" className="text-lg font-medium text-white" onClick={() => setIsOpen(false)}>Home</Link>
                        <Link href="/mint" className="text-lg font-medium text-white" onClick={() => setIsOpen(false)}>Mint Badges</Link>
                        {authenticated && (
                            <Link href="/profile" className="text-lg font-medium text-white" onClick={() => setIsOpen(false)}>Dashboard</Link>
                        )}
                        <hr className="border-white/5" />
                        <button
                            onClick={() => { login(); setIsOpen(false); }}
                            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold"
                        >
                            {authenticated ? 'My Profile' : 'Connect Wallet'}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
