# Bont Collection — Decentralized NFT Minting App

A fullstack Web3 NFT minting application built with **Solidity**, **Next.js**, and **ethers.js**. Mint unique digital collectibles from the Bont Collection on the Ethereum Sepolia testnet.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Smart Contract** | Solidity 0.8.20, OpenZeppelin ERC-721, Hardhat |
| **Frontend** | Next.js 14 (App Router), TypeScript, ethers.js v6 |
| **Metadata** | IPFS via Pinata |
| **Network** | Ethereum Sepolia Testnet |

---

## Project Structure

```
Bont/
├── contracts/                    # Solidity + Hardhat
│   ├── contracts/
│   │   └── NFTCollection.sol     # ERC-721 smart contract
│   ├── scripts/
│   │   ├── deploy.js             # Deploy to Sepolia
│   │   └── upload-metadata.js    # Upload metadata to Pinata
│   ├── hardhat.config.js
│   └── .env.example
│
├── frontend/                     # Next.js App
│   ├── app/                      # Pages & styles
│   ├── components/               # UI components
│   ├── hooks/                    # useWallet, useContract
│   ├── lib/                      # ABI, utils, Pinata
│   └── .env.local.example
│
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MetaMask](https://metamask.io/) browser extension
- Sepolia testnet ETH ([faucet](https://sepoliafaucet.com/))
- [Pinata](https://app.pinata.cloud/) account (for IPFS metadata)
- [Alchemy](https://www.alchemy.com/) or [Infura](https://infura.io/) Sepolia RPC URL

---

### 1. Smart Contract Setup

```bash
cd contracts
npm install
```

Create `.env` from the template:

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY
PRIVATE_KEY=your_wallet_private_key
BASE_TOKEN_URI=ipfs://YOUR_METADATA_CID/
PINATA_API_KEY=your_pinata_api_key
PINATA_SECRET_KEY=your_pinata_secret_key
```

#### Upload Metadata to IPFS (Optional)

```bash
npm run upload-metadata
```

#### Compile the Contract

```bash
npm run compile
```

#### Deploy to Sepolia

```bash
npm run deploy:sepolia
```

Copy the deployed contract address from the console output.

#### Local Development (Optional)

```bash
# Terminal 1: Start local Hardhat node
npm run node

# Terminal 2: Deploy to local node
npm run deploy:local
```

---

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env.local` from the template:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with the deployed contract address:

```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYOUR_DEPLOYED_CONTRACT_ADDRESS
```

#### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Features

### Wallet Connection
- MetaMask integration with connect/disconnect
- Truncated address display
- Automatic Sepolia network detection & switching

### NFT Minting
- One-click minting at 0.01 ETH per NFT
- Full transaction state tracking:
  - ⏳ Waiting for wallet confirmation
  - 🔄 Transaction pending
  - ✅ Transaction confirmed
- Etherscan transaction link

### Supply Tracking
- Real-time progress bar (minted / 100)
- Sold-out detection and UI

### Ownership Display
- Grid gallery of owned NFTs
- Token ID badge overlay
- Empty state for new users

### Metadata (IPFS)
- Token metadata stored on IPFS via Pinata
- Image and attributes per token
- IPFS → HTTP gateway resolution

---

## Smart Contract

**NFTCollection.sol** — ERC-721 Enumerable

| Function | Description |
|----------|-------------|
| `mintNFT()` | Mint a new NFT (0.01 ETH) |
| `totalSupply()` | Total minted NFTs |
| `balanceOf(address)` | NFTs owned by address |
| `tokenOfOwnerByIndex(address, index)` | Token ID by owner index |
| `tokenURI(tokenId)` | IPFS metadata URI |
| `setBaseURI(string)` | Update metadata URI (owner) |
| `withdraw()` | Withdraw funds (owner) |

**Constants:** `MAX_SUPPLY = 100`, `MINT_PRICE = 0.01 ETH`

**Event:** `NFTMinted(address indexed minter, uint256 indexed tokenId)`

---

## Environment Variables

### Smart Contract (`contracts/.env`)

| Variable | Description |
|----------|-------------|
| `SEPOLIA_RPC_URL` | Sepolia RPC endpoint |
| `PRIVATE_KEY` | Deployer wallet private key |
| `BASE_TOKEN_URI` | IPFS base URI for metadata |
| `PINATA_API_KEY` | Pinata API key |
| `PINATA_SECRET_KEY` | Pinata secret key |

### Frontend (`frontend/.env.local`)

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_CONTRACT_ADDRESS` | Deployed contract address |
| `NEXT_PUBLIC_PINATA_API_KEY` | Pinata API key (optional) |
| `NEXT_PUBLIC_PINATA_SECRET_KEY` | Pinata secret key (optional) |

---

## License

MIT
