import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bont Collection — NFT Minting",
  description:
    "Mint unique digital collectibles from the Bont Collection on Ethereum Sepolia. Connect your wallet and become a collector.",
  keywords: ["NFT", "Ethereum", "Sepolia", "Minting", "Web3", "Bont Collection"],
  openGraph: {
    title: "Bont Collection — NFT Minting",
    description: "Mint unique digital collectibles from the Bont Collection on Ethereum Sepolia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
