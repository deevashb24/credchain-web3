'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Award, Zap, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import GlassCard from '@/components/GlassCard';
import { usePrivy } from '@privy-io/react-auth';

const features = [
  {
    icon: ShieldCheck,
    title: 'Wallet Identity',
    description: 'Universal professional identity tied to your on-chain history.',
    color: 'text-primary'
  },
  {
    icon: Award,
    title: 'Verified Badges',
    description: 'Mint soulbound NFTs for your technical skills and certifications.',
    color: 'text-accent'
  },
  {
    icon: Zap,
    title: 'Real-time Reputation',
    description: 'Watch your score grow as you earn endorsements from top devs.',
    color: 'text-primary'
  },
  {
    icon: Users,
    title: 'Peer Reviews',
    description: 'Endorse colleagues and get vetted by the global Web3 community.',
    color: 'text-accent'
  }
];

export default function Home() {
  const { login, authenticated } = usePrivy();

  return (
    <div className="flex flex-col items-center gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative w-full max-w-6xl px-6 pt-12 flex flex-col items-center text-center gap-8">
        {/* Background glow effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/10 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-accent/10 blur-[100px] rounded-full -z-10" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border-white/10 text-xs font-bold tracking-widest uppercase text-primary mb-6">
            The Future of Professional Identity
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white mb-6">
            Build Your On-Chain <br />
            <span className="text-gradient">Professional Legacy.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-muted mb-10">
            CredChain is a decentralized reputation protocol that validates your skills through verified badges and community endorsements.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {authenticated ? (
              <Link
                href="/profile"
                className="px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold flex items-center gap-2 group hover:scale-[1.02] transition-all glow-primary"
              >
                Go to Dashboard
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <button
                onClick={login}
                className="px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold flex items-center gap-2 group hover:scale-[1.02] transition-all glow-primary"
              >
                Start Your Profile
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
            <Link
              href="/explore"
              className="px-8 py-4 rounded-2xl glass border-white/10 text-white font-bold hover:bg-white/5 transition-all"
            >
              Explore Talents
            </Link>
          </div>
        </motion.div>

        {/* Visual Showcase (Mockup) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 w-full max-w-4xl glass rounded-3xl p-2 border-white/5 overflow-hidden"
        >
          <div className="aspect-video bg-gradient-to-br from-slate-900 via-slate-950 to-black rounded-[20px] flex items-center justify-center relative border border-white/5">
            <div className="flex flex-col items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-primary/20 border-2 border-primary animate-pulse flex items-center justify-center">
                <ShieldCheck className="w-12 h-12 text-primary" />
              </div>
              <div className="space-y-2">
                <div className="h-4 w-48 bg-white/10 rounded-full mx-auto" />
                <div className="h-4 w-32 bg-white/5 rounded-full mx-auto" />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="w-full max-w-7xl px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
          >
            <GlassCard className="h-full">
              <div className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-muted leading-relaxed">{feature.description}</p>
            </GlassCard>
          </motion.div>
        ))}
      </section>

      {/* Stats Section */}
      <section className="w-full max-w-5xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 py-12 border-y border-white/5">
          {[
            { label: 'Verified Devs', value: '12K+' },
            { label: 'Badges Minted', value: '45K' },
            { label: 'Endorsements', value: '250K' },
            { label: 'Protocols', value: '80+' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-xs uppercase tracking-widest text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
