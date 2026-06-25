<p align="center">
  <h1 align="center">🛡️ CredChain — Web3 Reputation Protocol</h1>
  <p align="center"><strong>Establish Your Cryptographic Legacy on the Decentralized Network</strong></p>
  <p align="center">
    A Web3 reputation platform where users earn verified skill badges, build reputation scores, and receive peer endorsements — all recorded on-chain. Powered by Privy wallet authentication and a cyberpunk-futuristic UI.
  </p>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Privy-Web3_Auth-6C47FF" alt="Privy" />
  <img src="https://img.shields.io/badge/Framer_Motion-Animations-0055FF?logo=framer&logoColor=white" alt="Framer" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-Styling-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind" />
</p>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🛡️ **Identity Protocol** | Establish your cryptographic identity via decentralized verification nodes |
| 🏅 **Verified Badges** | Mint immutable skill credentials using the CredChain verification engine |
| 📊 **Reputation Index** | Track real-time standing across the global decentralized network |
| 👥 **Peer Validation** | Cross-verify expertise through sovereign community endorsements |
| 🔐 **Wallet Auth** | Seamless Web3 login via Privy |
| 🎨 **Cyberpunk UI** | Glassmorphism cards, scanline effects, and neon accent system |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Web3 Auth** | Privy |
| **Styling** | Tailwind CSS + Glassmorphism |
| **Animations** | Framer Motion |
| **Icons** | Lucide React |

---

## 🏗️ Architecture

```mermaid
graph TB
    subgraph App["📱 Next.js App"]
        Landing[Landing Page<br/>Cyberpunk Hero]
        Profile[User Profile<br/>Reputation Score]
        Mint[Badge Minting<br/>Credential Creation]
        PeerView[Peer Profiles<br/>Endorsement System]
    end

    subgraph Auth["🔐 Web3 Auth"]
        Privy[Privy<br/>Wallet Connection]
    end

    subgraph Components["🧩 UI Components"]
        BadgeCard[BadgeCard<br/>Skill Badges]
        RepMeter[ReputationMeter<br/>Score Visualization]
        GlassCard[GlassCard<br/>Glassmorphism Cards]
        Navbar[Navbar<br/>Navigation + Auth]
    end

    Landing -->|Connect Wallet| Privy
    Privy -->|Authenticated| Profile
    Profile --> RepMeter
    Profile --> BadgeCard
    Mint -->|Create| BadgeCard
    PeerView -->|Endorse| Profile
```

---

## 🔄 Reputation Flow

```mermaid
flowchart LR
    A[Connect Wallet<br/>via Privy] --> B[Create Profile]
    B --> C[Mint Skill Badges 🏅]
    C --> D[Peers Endorse You 👥]
    D --> E[Reputation Score<br/>Increases 📊]
    E --> F[Unlock Higher<br/>Trust Tier 🛡️]
```

---

## 📁 Project Structure

```
credchain/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Landing page (Hero + Features)
│   │   ├── layout.tsx        # Root layout + Privy provider
│   │   ├── profile/          # User profile + reputation
│   │   ├── mint/             # Badge minting
│   │   ├── p/                # Public profiles
│   │   └── globals.css       # Design tokens + cyberpunk theme
│   └── components/
│       ├── BadgeCard.tsx      # Skill badge display
│       ├── ReputationMeter.tsx # Score visualization
│       ├── GlassCard.tsx      # Reusable glass card
│       ├── Navbar.tsx         # Top navigation
│       └── Providers.tsx      # Privy + app providers
├── public/                    # Static assets
├── tailwind.config.ts
└── package.json
```

---

## 🚀 Quick Start

```bash
git clone https://github.com/deevashb24/credchain-web3.git
cd credchain-web3
npm install

# Configure environment
echo "NEXT_PUBLIC_PRIVY_APP_ID=your-privy-app-id" > .env.local

npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to enter the protocol.

---

## 🎨 Design System

- **Theme**: Cyberpunk Noir — pure black base with neon accent
- **Grid**: Subtle scanline overlay with grid pattern background
- **Cards**: Glassmorphism with accent border glow
- **Typography**: Monospace font system for the tech/hacker aesthetic
- **Animations**: Smooth scale + opacity entrances via Framer Motion

---

## 📄 License

MIT License

---

<p align="center">
  <strong>[ PROTOCOL.INITIATED ] — Build your on-chain reputation 🛡️</strong>
</p>
