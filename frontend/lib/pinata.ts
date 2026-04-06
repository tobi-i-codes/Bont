/**
 * Pinata IPFS upload utilities.
 *
 * These use the Pinata REST API directly.
 * Set NEXT_PUBLIC_PINATA_API_KEY and NEXT_PUBLIC_PINATA_SECRET_KEY in .env.local
 * ⚠️  For production, proxy through a backend to protect API keys.
 */

const PINATA_BASE = "https://api.pinata.cloud";

interface PinataResponse {
  IpfsHash: string;
  PinSize: number;
  Timestamp: string;
}

function getHeaders(): Record<string, string> {
  const apiKey = process.env.NEXT_PUBLIC_PINATA_API_KEY || "";
  const secretKey = process.env.NEXT_PUBLIC_PINATA_SECRET_KEY || "";

  return {
    pinata_api_key: apiKey,
    pinata_secret_api_key: secretKey,
  };
}

/** Upload a JSON object to Pinata IPFS */
export async function uploadJSON(
  data: Record<string, unknown>,
  name: string
): Promise<string> {
  const response = await fetch(`${PINATA_BASE}/pinning/pinJSONToIPFS`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getHeaders(),
    },
    body: JSON.stringify({
      pinataContent: data,
      pinataMetadata: { name },
    }),
  });

  if (!response.ok) {
    throw new Error(`Pinata upload failed: ${response.statusText}`);
  }

  const result: PinataResponse = await response.json();
  return result.IpfsHash;
}

/** Upload a File to Pinata IPFS */
export async function uploadFile(file: File, name?: string): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append(
    "pinataMetadata",
    JSON.stringify({ name: name || file.name })
  );

  const response = await fetch(`${PINATA_BASE}/pinning/pinFileToIPFS`, {
    method: "POST",
    headers: getHeaders(),
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Pinata upload failed: ${response.statusText}`);
  }

  const result: PinataResponse = await response.json();
  return result.IpfsHash;
}

/** Build a metadata object for an NFT */
export function buildMetadata(
  tokenId: number,
  imageCid: string
): Record<string, unknown> {
  return {
    name: `Bont Collection #${tokenId}`,
    description:
      "A unique digital collectible from the Bont Collection, minted on the Ethereum Sepolia testnet.",
    image: `ipfs://${imageCid}`,
    attributes: [
      { trait_type: "Edition", value: `${tokenId}` },
      { trait_type: "Collection", value: "Bont" },
      { trait_type: "Blockchain", value: "Ethereum" },
      { trait_type: "Network", value: "Sepolia" },
    ],
  };
}
