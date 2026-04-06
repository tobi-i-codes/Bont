"use client";

import { useState, useEffect, useCallback } from "react";
import { SEPOLIA_CHAIN_ID, SEPOLIA_CHAIN_ID_HEX, SEPOLIA_NETWORK_PARAMS } from "@/lib/contract";
import { isMetaMaskInstalled } from "@/lib/utils";

export interface WalletState {
  address: string | null;
  chainId: number | null;
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  isCorrectNetwork: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
  switchToSepolia: () => Promise<void>;
}

export function useWallet(): WalletState {
  const [address, setAddress] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isConnected = !!address;
  const isCorrectNetwork = chainId === SEPOLIA_CHAIN_ID;

  // Handle account changes
  const handleAccountsChanged = useCallback((accounts: string[]) => {
    if (accounts.length === 0) {
      setAddress(null);
    } else {
      setAddress(accounts[0]);
    }
    setError(null);
  }, []);

  // Handle chain changes
  const handleChainChanged = useCallback((newChainId: string) => {
    setChainId(parseInt(newChainId, 16));
  }, []);

  // Setup event listeners
  useEffect(() => {
    if (!isMetaMaskInstalled()) return;

    const ethereum = window.ethereum!;
    ethereum.on("accountsChanged", handleAccountsChanged);
    ethereum.on("chainChanged", handleChainChanged);

    // Check if already connected
    ethereum
      .request({ method: "eth_accounts" })
      .then((accounts: string[]) => {
        if (accounts.length > 0) {
          setAddress(accounts[0]);
        }
      })
      .catch(() => {});

    // Get current chain
    ethereum
      .request({ method: "eth_chainId" })
      .then((id: string) => {
        setChainId(parseInt(id, 16));
      })
      .catch(() => {});

    return () => {
      ethereum.removeListener("accountsChanged", handleAccountsChanged);
      ethereum.removeListener("chainChanged", handleChainChanged);
    };
  }, [handleAccountsChanged, handleChainChanged]);

  const connect = useCallback(async () => {
    if (!isMetaMaskInstalled()) {
      setError("MetaMask is not installed. Please install it to continue.");
      return;
    }

    setIsConnecting(true);
    setError(null);

    try {
      const accounts = await window.ethereum!.request({
        method: "eth_requestAccounts",
      });

      if (accounts.length > 0) {
        setAddress(accounts[0]);
      }

      const currentChainId = await window.ethereum!.request({
        method: "eth_chainId",
      });
      setChainId(parseInt(currentChainId, 16));
    } catch (err: unknown) {
      const e = err as { code?: number; message?: string };
      if (e.code === 4001) {
        setError("Connection rejected by user.");
      } else {
        setError(e.message || "Failed to connect wallet.");
      }
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setAddress(null);
    setChainId(null);
    setError(null);
  }, []);

  const switchToSepolia = useCallback(async () => {
    if (!isMetaMaskInstalled()) return;

    try {
      await window.ethereum!.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: SEPOLIA_CHAIN_ID_HEX }],
      });
    } catch (err: unknown) {
      const e = err as { code?: number };
      // Chain not added — add it
      if (e.code === 4902) {
        try {
          await window.ethereum!.request({
            method: "wallet_addEthereumChain",
            params: [SEPOLIA_NETWORK_PARAMS],
          });
        } catch {
          setError("Failed to add Sepolia network.");
        }
      } else {
        setError("Failed to switch network.");
      }
    }
  }, []);

  return {
    address,
    chainId,
    isConnected,
    isConnecting,
    error,
    isCorrectNetwork,
    connect,
    disconnect,
    switchToSepolia,
  };
}
