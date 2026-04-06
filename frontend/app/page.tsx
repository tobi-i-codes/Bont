"use client";

import { useWallet } from "@/hooks/useWallet";
import { useContract } from "@/hooks/useContract";
import ConnectWallet from "@/components/ConnectWallet";
import MintSection from "@/components/MintSection";
import SupplyTracker from "@/components/SupplyTracker";
import OwnedNFTs from "@/components/OwnedNFTs";
import Image from "next/image";

export default function Home() {
  const wallet = useWallet();
  const contract = useContract(wallet);

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 2L2 9.5V22.5L16 30L30 22.5V9.5L16 2Z" fill="var(--brand)" fillOpacity="0.1" stroke="var(--brand)" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M16 2L30 9.5L16 17L2 9.5L16 2Z" fill="var(--brand)" fillOpacity="0.2" stroke="var(--brand)" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M16 30V17M2 9.5L16 17M30 9.5L16 17" stroke="var(--brand)" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
            <span>BONT</span>
          </div>
          <ConnectWallet wallet={wallet} />
        </div>
      </header>

      <main className="app-container">
        {/* Network Warning */}
        {wallet.isConnected && !wallet.isCorrectNetwork && (
          <div className="network-warning fade-in">
            <span>⚠️</span>
            <span>Please switch to Sepolia testnet to interact with this app.</span>
            <button onClick={wallet.switchToSepolia}>Switch Network</button>
          </div>
        )}

        {/* Hero */}
        <section className="hero">
          <div className="hero-artwork">
            <Image
              src="/nft-artwork.png"
              alt="Bont Collection NFT"
              width={480}
              height={480}
              priority
            />
          </div>
          <MintSection wallet={wallet} contract={contract} />
        </section>

        {/* Supply Tracker */}
        <SupplyTracker contract={contract} />

        {/* Owned NFTs */}
        <OwnedNFTs wallet={wallet} contract={contract} />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="app-container">
          <p className="footer-text">
            Bont Collection · Built on{" "}
            <a
              href="https://ethereum.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ethereum
            </a>{" "}
            · Deployed on{" "}
            <a
              href="https://sepolia.etherscan.io"
              target="_blank"
              rel="noopener noreferrer"
            >
              Sepolia
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
