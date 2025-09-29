# RightChain - Your Pocket Legal Shield

A comprehensive Next.js application built on Base that empowers individuals with state-specific legal rights and on-demand smart contract generation for real-time protection.

## 🚀 Features

### Know Your Rights (KYR)
- **State-Specific Legal Rights**: Access location-specific legal rights information
- **Scenario-Based Access**: Rights organized by common situations (police interaction, tenant rights, traffic stops, etc.)
- **Comprehensive Coverage**: Constitutional, statutory, and common law rights
- **Save & Share**: Save important rights to your vault and share with others

### Smart Contract Generation
- **One-Tap Contracts**: Generate legally binding smart contracts instantly
- **Multiple Templates**: Consent revocation, evidence preservation, temporary restraining agreements
- **Custom Clauses**: Add personalized terms for advanced users
- **Base Blockchain**: Deploy contracts directly to Base network
- **IPFS Storage**: Decentralized document storage for immutability

### Secure Legal Asset Vault
- **End-to-End Encryption**: Secure storage for all legal documents
- **Access Controls**: Granular permissions for document management
- **Audit Trail**: Complete history of all actions and modifications
- **Multi-Format Support**: Store contracts, rights information, and evidence

### Emergency Quick-Actions
- **Instant Protection**: Pre-defined actions for urgent situations
- **One-Tap Execution**: Generate and deploy contracts in seconds
- **High-Priority Actions**: Consent revocation, evidence preservation, do-not-consent notices
- **Blockchain Verification**: Immediate on-chain deployment

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Blockchain**: Base network integration
- **Wallet**: Wagmi + ethers.js for wallet connectivity
- **Storage**: IPFS for decentralized document storage
- **State Management**: React hooks with Context API
- **UI Components**: Custom component library with Radix UI

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- A Base-compatible wallet (MetaMask, Coinbase Wallet, etc.)
- WalletConnect Project ID (for mobile wallet support)

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/vistara-apps/ebf32a71-26b1-4a46-bbd9-c01cf6529736.git
   cd rightchain
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` and add your configuration:
   ```env
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
   NEXT_PUBLIC_PINATA_API_KEY=your_pinata_api_key
   NEXT_PUBLIC_PINATA_SECRET_KEY=your_pinata_secret_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### WalletConnect Setup
1. Visit [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Create a new project
3. Copy the Project ID to your `.env.local` file

### IPFS/Pinata Setup
1. Visit [Pinata](https://www.pinata.cloud/)
2. Create an account and get your API keys
3. Add the keys to your `.env.local` file

### Supported Wallets
- MetaMask
- Coinbase Wallet
- WalletConnect-compatible wallets
- Any Base-compatible wallet

## 📁 Project Structure

```
rightchain/
├── app/                          # Next.js app directory
│   ├── (dashboard)/             # Dashboard layout
│   ├── contracts/               # Contract generation pages
│   ├── emergency/               # Emergency actions pages
│   ├── kyr/                     # Know Your Rights pages
│   ├── vault/                   # Legal vault pages
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── components/                  # Reusable components
│   ├── ui/                      # UI component library
│   ├── AppShell.tsx             # Main app layout
│   ├── ErrorBoundary.tsx        # Error handling
│   ├── Loading.tsx              # Loading components
│   └── WalletConnectButton.tsx  # Wallet connection
├── hooks/                       # Custom React hooks
│   └── useWallet.ts             # Wallet management hook
├── lib/                         # Utility libraries
│   ├── constants.ts             # App constants and data
│   ├── types.ts                 # TypeScript type definitions
│   ├── utils.ts                 # Utility functions
│   └── wallet.ts                # Blockchain utilities
├── data/                        # Static data files
├── public/                      # Static assets
└── ...
```

## 🎨 Design System

### Colors
- **Primary**: Base blue (`hsl(210, 100%, 60%)`)
- **Background**: Clean white/light gray
- **Surface**: Card backgrounds
- **Danger**: Error states and warnings

### Typography
- **Display**: 4xl font-bold for headings
- **Heading**: 2xl font-semibold for section titles
- **Body**: base font-normal for content
- **Caption**: sm font-light for metadata

### Components
- **AppShell**: Main application layout
- **Card**: Content containers with variants
- **Button**: Interactive elements with multiple styles
- **LegalTemplateSelector**: Contract template selection
- **WalletConnectButton**: Wallet connection interface

## 🔐 Security Features

- **End-to-End Encryption**: All stored documents are encrypted
- **Wallet-Based Authentication**: No passwords, wallet signatures only
- **IPFS Storage**: Decentralized, immutable document storage
- **Audit Trails**: Complete history of all actions
- **Access Controls**: Granular permissions system

## 🚀 Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment
```bash
npm run build
npm start
```

## 📚 API Documentation

### Smart Contract Templates
- `consent_revocation`: Formal consent withdrawal
- `evidence_preservation`: Evidence documentation and preservation
- `temporary_restraining`: Temporary legal restrictions
- `property_rights`: Property ownership and transfer
- `contract_termination`: Contract cancellation agreements

### Legal Rights Database
- **States**: CA, NY (expanding)
- **Scenarios**: Police interaction, tenant rights, traffic stops, etc.
- **Categories**: Constitutional, statutory, common law

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Legal Disclaimer

**RightChain is not legal advice.** This application provides general legal information and contract templates. It is not a substitute for professional legal counsel. Users should consult with qualified attorneys for their specific legal needs.

## 📞 Support

- **Email**: support@rightchain.app
- **Documentation**: [docs.rightchain.app](https://docs.rightchain.app)
- **Issues**: [GitHub Issues](https://github.com/vistara-apps/ebf32a71-26b1-4a46-bbd9-c01cf6529736/issues)

## 🔄 Roadmap

- [ ] Additional state legal databases
- [ ] Mobile app development
- [ ] Attorney consultation integration
- [ ] Multi-language support
- [ ] Advanced contract customization
- [ ] Court filing integration

---

Built with ❤️ on Base

