# Solana Pay Mini Kit 🇺🇦 ⚡

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Solana Pay](https://img.shields.io/badge/Solana_Pay-Compatible-9945FF)](https://solanapay.com)
[![Public Good](https://img.shields.io/badge/Category-Public_Good-14F195)](https://superteam.fun)

An open-source, mobile-first **starter kit and reference implementation** for Ukrainian freelancers, creators, small businesses, and beginner developers to safely generate, accept, and verify **USDC & SOL** payments using [Solana Pay](https://solanapay.com).

Developed with the support of **Superteam Ukraine** as an educational public good for the Solana ecosystem.

---

## 🌟 Key Features

1. **Instant Invoice Generator:** Generate compliant Solana Pay payment requests in seconds (USDC on Solana or native SOL).
2. **Standard-Compliant QR Code:** Generates standard `solana:` URI schemes compatible with Phantom, Solflare, Backpack, and other major wallets.
3. **Mobile-First "Pay in Wallet" Flow:** One-tap deep linking directly into mobile wallets on iOS & Android.
4. **On-Chain Verification Reference:** Simple client-side signature lookup and explorer verification without heavy backend dependencies.
5. **Safety-First Checklists (UA & EN):** Best practices for non-technical users to avoid common wallet and address errors.

---

## 📐 Architecture & Payment Flow

```mermaid
sequenceDiagram
    autonumber
    actor Merchant as Freelancer / Merchant
    actor Customer as Payer / Customer
    participant App as Solana Pay Mini Kit
    participant Wallet as Solana Mobile Wallet (Phantom/Solflare)
    participant Cluster as Solana Network (Mainnet / Devnet)

    Merchant->>App: Enter amount (e.g. 25 USDC) & Memo
    App-->>Merchant: Display Solana Pay QR + Deep Link
    Customer->>App: Scan QR or tap "Pay in Wallet"
    App->>Wallet: Transfer request (solana: URI)
    Customer->>Wallet: Approve Transaction
    Wallet->>Cluster: Broadcast signed transaction
    Cluster-->>App: Confirmation via RPC Signature Lookup
    App-->>Merchant: Visual Payment Received Confirmation ✅
```

---

## 🚀 Quick Start (Running the Demo)

### Option 1: Instant Standalone (No Node.js Required)
Simply open `demo/index.html` in any modern web browser or serve it via GitHub Pages.

### Option 2: Local HTTP Server
```bash
# Clone the repository
git clone https://github.com/bit-nexus-labs/solana-pay-mini-kit.git
cd solana-pay-mini-kit

# Start a local static server (Python or Node)
python -m http.server 3000
# or
npx serve demo
```
Open `http://localhost:3000` in your browser.

---

## 📁 Repository Structure

```
├── demo/
│   ├── index.html       # Mobile-first interactive invoice & QR payment interface
│   ├── app.js           # Solana Pay URI generator, QR rendering & RPC check logic
│   └── style.css        # Clean, modern UI styling
├── docs/
│   ├── WALLET_SAFETY_GUIDE_UA.md  # Безпековий посібник для користувачів гаманців
│   ├── INTEGRATION_GUIDE.md       # Step-by-step developer integration instructions
│   └── ARCHITECTURE.md            # Technical specification & Solana Pay URI schema
├── LICENSE              # MIT Open-Source License
└── README.md            # Main documentation
```

---

## 🇺🇦 Огляд проєкту українською мовою

**Solana Pay Mini Kit** — це відкритий стартовий набір, створений для того, щоб зробити прийом платежів у криптовалюті (USDC та SOL) простим і безпечним для українських користувачів:
- **Для фрилансерів:** Швидке виставлення рахунку за послуги іноземним або локальним клієнтам без банківської тяганини.
- **Для малого бізнесу:** Можливість приймати оплату на касі через QR-код без високих комісій банківського еквайрингу.
- **Для білдерів-початківців:** Зрозумілий чистий код інтеграції стандарту Solana Pay для впровадження у власні веб-додатки та Telegram-боти.

---

## 🛡️ Safety & Security Principles

- **Non-Custodial:** Solana Pay Mini Kit never requests, stores, or handles private keys or seed phrases.
- **Direct Settlement:** Funds transfer directly from the customer's wallet to the merchant's public address on-chain.
- **Explicit Verification:** Built-in RPC checks verify the exact transaction signature before marking an invoice as paid.

---

## 📜 Roadmap & Milestones

- [x] **Milestone 1:** Research, scope definition, and baseline architecture.
- [x] **Milestone 2:** Interactive invoice demo, standard QR generator, and mobile deep-link flow.
- [ ] **Milestone 3:** Real-time WebSocket signature listening & multi-currency selector (USDC / EURC / SOL).
- [ ] **Milestone 4:** Telegram Mini App starter integration & developer guide release.

---

## 📄 License
This project is licensed under the **MIT License** — free for commercial and non-commercial use.
