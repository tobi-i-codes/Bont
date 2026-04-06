"use client";

import type { TxState } from "@/hooks/useContract";
import { getEtherscanTxUrl } from "@/lib/utils";

interface TransactionStatusProps {
  state: TxState;
  txHash: string | null;
  error: string | null;
  onReset: () => void;
}

export default function TransactionStatus({
  state,
  txHash,
  error,
  onReset,
}: TransactionStatusProps) {
  if (state === "idle") return null;

  return (
    <div className={`tx-status ${state}`}>
      {state === "confirming" && (
        <>
          <span className="spinner" />
          <span>Waiting for wallet confirmation…</span>
        </>
      )}

      {state === "pending" && (
        <>
          <span className="spinner" />
          <span>
            Transaction pending…{" "}
            {txHash && (
              <a
                href={getEtherscanTxUrl(txHash)}
                target="_blank"
                rel="noopener noreferrer"
                className="tx-link"
              >
                View on Etherscan ↗
              </a>
            )}
          </span>
        </>
      )}

      {state === "confirmed" && (
        <>
          <span className="tx-icon">✓</span>
          <span>
            NFT minted successfully!{" "}
            {txHash && (
              <a
                href={getEtherscanTxUrl(txHash)}
                target="_blank"
                rel="noopener noreferrer"
                className="tx-link"
              >
                View on Etherscan ↗
              </a>
            )}
          </span>
          <button
            onClick={onReset}
            style={{
              marginLeft: "auto",
              background: "none",
              border: "none",
              color: "inherit",
              cursor: "pointer",
              opacity: 0.6,
              fontSize: "14px",
              fontFamily: "var(--font-sans)",
            }}
          >
            ✕
          </button>
        </>
      )}

      {state === "error" && (
        <>
          <span className="tx-icon">✕</span>
          <span>{error || "Transaction failed."}</span>
          <button
            onClick={onReset}
            style={{
              marginLeft: "auto",
              background: "none",
              border: "none",
              color: "inherit",
              cursor: "pointer",
              opacity: 0.6,
              fontSize: "14px",
              fontFamily: "var(--font-sans)",
            }}
          >
            Dismiss
          </button>
        </>
      )}
    </div>
  );
}
