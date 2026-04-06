"use client";

import { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "@/lib/contract";
import type { WalletState } from "./useWallet";

export type TxState = "idle" | "confirming" | "pending" | "confirmed" | "error";

export interface ContractState {
  totalSupply: number;
  maxSupply: number;
  mintPrice: bigint;
  ownedTokenIds: number[];
  isLoading: boolean;
  txState: TxState;
  txHash: string | null;
  txError: string | null;
  isSoldOut: boolean;
  mint: () => Promise<void>;
  refresh: () => Promise<void>;
  resetTx: () => void;
}

export function useContract(wallet: WalletState): ContractState {
  const [totalSupply, setTotalSupply] = useState(0);
  const [maxSupply, setMaxSupply] = useState(100);
  const [mintPrice, setMintPrice] = useState<bigint>(BigInt("10000000000000000")); // 0.01 ETH
  const [ownedTokenIds, setOwnedTokenIds] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [txState, setTxState] = useState<TxState>("idle");
  const [txHash, setTxHash] = useState<string | null>(null);
  const [txError, setTxError] = useState<string | null>(null);

  const isSoldOut = totalSupply >= maxSupply;

  /** Get a read-only provider */
  const getProvider = useCallback(() => {
    if (typeof window === "undefined" || !window.ethereum) return null;
    return new ethers.BrowserProvider(window.ethereum);
  }, []);

  /** Get a read-only contract instance */
  const getReadContract = useCallback(async () => {
    const provider = getProvider();
    if (!provider) return null;
    return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
  }, [getProvider]);

  /** Get a writable contract instance (requires signer) */
  const getWriteContract = useCallback(async () => {
    const provider = getProvider();
    if (!provider) return null;
    const signer = await provider.getSigner();
    return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  }, [getProvider]);

  /** Fetch contract data (supply, price, owned tokens) */
  const refresh = useCallback(async () => {
    try {
      setIsLoading(true);
      const contract = await getReadContract();
      if (!contract) return;

      const [supply, max, price] = await Promise.all([
        contract.totalSupply(),
        contract.MAX_SUPPLY(),
        contract.MINT_PRICE(),
      ]);

      setTotalSupply(Number(supply));
      setMaxSupply(Number(max));
      setMintPrice(price);

      // Fetch owned tokens if wallet is connected
      if (wallet.address && wallet.isCorrectNetwork) {
        try {
          const balance = await contract.balanceOf(wallet.address);
          const balanceNum = Number(balance);
          const tokenIds: number[] = [];

          for (let i = 0; i < balanceNum; i++) {
            const tokenId = await contract.tokenOfOwnerByIndex(wallet.address, i);
            tokenIds.push(Number(tokenId));
          }

          setOwnedTokenIds(tokenIds.sort((a, b) => a - b));
        } catch {
          setOwnedTokenIds([]);
        }
      } else {
        setOwnedTokenIds([]);
      }
    } catch (err) {
      console.error("Failed to fetch contract data:", err);
    } finally {
      setIsLoading(false);
    }
  }, [getReadContract, wallet.address, wallet.isCorrectNetwork]);

  /** Mint a new NFT */
  const mint = useCallback(async () => {
    if (!wallet.isConnected || !wallet.isCorrectNetwork || isSoldOut) return;

    setTxState("confirming");
    setTxHash(null);
    setTxError(null);

    try {
      const contract = await getWriteContract();
      if (!contract) throw new Error("Contract unavailable");

      // Send mint transaction
      const tx = await contract.mintNFT({ value: mintPrice });
      setTxState("pending");
      setTxHash(tx.hash);

      // Wait for confirmation
      await tx.wait();
      setTxState("confirmed");

      // Refresh data
      await refresh();
    } catch (err: unknown) {
      setTxState("error");
      const e = err as { code?: string; reason?: string; message?: string };

      if (e.code === "ACTION_REJECTED") {
        setTxError("Transaction rejected by user.");
      } else if (e.reason) {
        setTxError(e.reason);
      } else {
        setTxError(e.message || "Minting failed. Please try again.");
      }
    }
  }, [wallet, isSoldOut, getWriteContract, mintPrice, refresh]);

  const resetTx = useCallback(() => {
    setTxState("idle");
    setTxHash(null);
    setTxError(null);
  }, []);

  // Fetch data on mount and when wallet changes
  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    totalSupply,
    maxSupply,
    mintPrice,
    ownedTokenIds,
    isLoading,
    txState,
    txHash,
    txError,
    isSoldOut,
    mint,
    refresh,
    resetTx,
  };
}
