"use client";

import type { WalletState } from "@/hooks/useWallet";
import type { ContractState } from "@/hooks/useContract";
import NFTCard from "./NFTCard";

interface OwnedNFTsProps {
  wallet: WalletState;
  contract: ContractState;
}

export default function OwnedNFTs({ wallet, contract }: OwnedNFTsProps) {
  if (!wallet.isConnected) {
    return (
      <section className="owned-section">
        <div className="section-header">
          <h2 className="section-title">Your NFTs</h2>
        </div>
        <div className="connect-prompt">
          <p className="connect-prompt-text">
            Connect your wallet to view your NFTs
          </p>
          <button className="connect-prompt-btn" onClick={wallet.connect}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="4" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M4 4V3a2 2 0 012-2h4a2 2 0 012 2v1" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="11" cy="9" r="1.5" fill="currentColor" />
            </svg>
            Connect Wallet
          </button>
        </div>
      </section>
    );
  }

  if (!wallet.isCorrectNetwork) {
    return (
      <section className="owned-section">
        <div className="section-header">
          <h2 className="section-title">Your NFTs</h2>
        </div>
        <div className="empty-state">
          <div className="empty-state-icon">⚠️</div>
          <p className="empty-state-title">Wrong Network</p>
          <p className="empty-state-text">Switch to Sepolia testnet to view your NFTs.</p>
        </div>
      </section>
    );
  }

  if (contract.isLoading) {
    return (
      <section className="owned-section">
        <div className="section-header">
          <h2 className="section-title">Your NFTs</h2>
        </div>
        <div className="nft-grid">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="nft-card">
              <div className="nft-card-image">
                <div className="skeleton" style={{ width: "100%", height: "100%", aspectRatio: "1" }} />
              </div>
              <div className="nft-card-info">
                <div className="skeleton" style={{ width: "80%", height: 14, marginBottom: 6 }} />
                <div className="skeleton" style={{ width: "50%", height: 12 }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="owned-section">
      <div className="section-header">
        <h2 className="section-title">Your NFTs</h2>
        {contract.ownedTokenIds.length > 0 && (
          <span className="section-count">{contract.ownedTokenIds.length}</span>
        )}
      </div>

      {contract.ownedTokenIds.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🖼️</div>
          <p className="empty-state-title">No NFTs yet</p>
          <p className="empty-state-text">
            Mint your first NFT to see it here.
          </p>
        </div>
      ) : (
        <div className="nft-grid">
          {contract.ownedTokenIds.map((tokenId) => (
            <NFTCard key={tokenId} tokenId={tokenId} />
          ))}
        </div>
      )}
    </section>
  );
}
