"use client";

import { truncateAddress } from "@/lib/utils";
import type { WalletState } from "@/hooks/useWallet";

interface ConnectWalletProps {
  wallet: WalletState;
}

export default function ConnectWallet({ wallet }: ConnectWalletProps) {
  if (wallet.error && !wallet.isConnected) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "12px", color: "var(--error)" }}>
          {wallet.error}
        </span>
        <button className="wallet-btn" onClick={wallet.connect}>
          Retry
        </button>
      </div>
    );
  }

  if (wallet.isConnected && wallet.address) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div className="wallet-btn connected">
          <span className="wallet-dot" />
          <span className="wallet-address">
            {truncateAddress(wallet.address)}
          </span>
        </div>
        <button className="wallet-disconnect" onClick={wallet.disconnect}>
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      className="wallet-btn"
      onClick={wallet.connect}
      disabled={wallet.isConnecting}
    >
      {wallet.isConnecting ? (
        <>
          <span className="spinner" />
          Connecting…
        </>
      ) : (
        <>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="1" y="4" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M4 4V3a2 2 0 012-2h4a2 2 0 012 2v1" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="11" cy="9" r="1.5" fill="currentColor" />
          </svg>
          Connect Wallet
        </>
      )}
    </button>
  );
}
