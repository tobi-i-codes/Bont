"use client";

import type { ContractState } from "@/hooks/useContract";

interface SupplyTrackerProps {
  contract: ContractState;
}

export default function SupplyTracker({ contract }: SupplyTrackerProps) {
  const percentage =
    contract.maxSupply > 0
      ? (contract.totalSupply / contract.maxSupply) * 100
      : 0;

  return (
    <section className="supply-section">
      <div className="supply-card">
        <div className="supply-header">
          <span className="supply-label">Minting Progress</span>
          <span className="supply-count">
            {contract.isLoading ? (
              <span className="skeleton" style={{ width: 60, height: 16, display: "inline-block" }} />
            ) : (
              <>
                {contract.totalSupply} <span>/ {contract.maxSupply}</span>
              </>
            )}
          </span>
        </div>

        <div className="supply-bar-track">
          <div
            className={`supply-bar-fill ${contract.isSoldOut ? "full" : ""}`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        {contract.isSoldOut && (
          <div className="supply-soldout fade-in">
            <span>✓</span>
            Sold Out
          </div>
        )}
      </div>
    </section>
  );
}
