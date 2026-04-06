"use client";

import type { WalletState } from "@/hooks/useWallet";
import type { ContractState } from "@/hooks/useContract";
import TransactionStatus from "./TransactionStatus";
import { ethers } from "ethers";

interface MintSectionProps {
  wallet: WalletState;
  contract: ContractState;
}

export default function MintSection({ wallet, contract }: MintSectionProps) {
  const priceDisplay = ethers.formatEther(contract.mintPrice);
  const canMint =
    wallet.isConnected &&
    wallet.isCorrectNetwork &&
    !contract.isSoldOut &&
    contract.txState !== "confirming" &&
    contract.txState !== "pending";

  return (
    <div className="hero-info">
      <div className="hero-badge">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M5 0L6.18 3.82L10 5L6.18 6.18L5 10L3.82 6.18L0 5L3.82 3.82L5 0Z" fill="currentColor" />
        </svg>
        ERC-721 on Sepolia
      </div>

      <h1 className="hero-title">Bont Collection</h1>

      <p className="hero-description">
        A curated collection of 100 unique digital collectibles on the Ethereum
        blockchain. Connect your wallet to mint and become a collector.
      </p>

      <div className="hero-price">
        <span className="hero-price-value">{priceDisplay} ETH</span>
        <span className="hero-price-label">per mint</span>
      </div>

      {!wallet.isConnected ? (
        <button className="mint-btn" onClick={wallet.connect}>
          Connect Wallet to Mint
        </button>
      ) : !wallet.isCorrectNetwork ? (
        <button className="mint-btn" onClick={wallet.switchToSepolia}>
          Switch to Sepolia
        </button>
      ) : contract.isSoldOut ? (
        <div className="mint-btn-soldout">Sold Out</div>
      ) : (
        <button
          className={`mint-btn ${contract.txState === "confirming" || contract.txState === "pending" ? "minting" : ""}`}
          onClick={contract.mint}
          disabled={!canMint}
        >
          {contract.txState === "confirming" || contract.txState === "pending" ? (
            <>
              <span className="spinner" />
              Minting…
            </>
          ) : (
            "Mint NFT"
          )}
        </button>
      )}

      <TransactionStatus
        state={contract.txState}
        txHash={contract.txHash}
        error={contract.txError}
        onReset={contract.resetTx}
      />
    </div>
  );
}
