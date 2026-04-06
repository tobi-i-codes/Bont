"use client";

interface NFTCardProps {
  tokenId: number;
}

export default function NFTCard({ tokenId }: NFTCardProps) {
  return (
    <div className="nft-card fade-in">
      <div className="nft-card-image">
        <img
          src="/nft-artwork.png"
          alt={`Bont Collection #${tokenId}`}
          loading="lazy"
        />
        <span className="nft-card-id-badge">#{tokenId}</span>
      </div>
      <div className="nft-card-info">
        <span className="nft-card-name">Bont #{tokenId}</span>
        <span className="nft-card-collection">Bont Collection</span>
      </div>
    </div>
  );
}
