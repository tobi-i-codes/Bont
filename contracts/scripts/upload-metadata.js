/**
 * Upload NFT metadata to Pinata (IPFS)
 *
 * This script creates metadata JSON for each token (1–100)
 * and uploads them to IPFS via Pinata. The resulting CID
 * is used as the baseTokenURI for the smart contract.
 *
 * Usage:
 *   1. Set PINATA_API_KEY and PINATA_SECRET_KEY in .env
 *   2. Upload your NFT image first and set IMAGE_CID below
 *   3. Run: npm run upload-metadata
 */

const axios = require("axios");
require("dotenv").config();

const PINATA_API_KEY = process.env.PINATA_API_KEY;
const PINATA_SECRET_KEY = process.env.PINATA_SECRET_KEY;

// Replace with your actual image CID after uploading
const IMAGE_CID = process.env.NFT_IMAGE_CID || "QmYourImageCIDHere";

const TOTAL_TOKENS = 100;

const PINATA_BASE_URL = "https://api.pinata.cloud";

const pinataHeaders = {
  pinata_api_key: PINATA_API_KEY,
  pinata_secret_api_key: PINATA_SECRET_KEY,
};

async function uploadJSON(data, name) {
  const response = await axios.post(
    `${PINATA_BASE_URL}/pinning/pinJSONToIPFS`,
    {
      pinataContent: data,
      pinataMetadata: { name },
    },
    { headers: pinataHeaders }
  );
  return response.data.IpfsHash;
}

async function uploadImageFile(filePath) {
  const FormData = require("form-data");
  const fs = require("fs");

  const formData = new FormData();
  formData.append("file", fs.createReadStream(filePath));
  formData.append(
    "pinataMetadata",
    JSON.stringify({ name: "bont-nft-image" })
  );

  const response = await axios.post(
    `${PINATA_BASE_URL}/pinning/pinFileToIPFS`,
    formData,
    {
      maxBodyLength: Infinity,
      headers: {
        ...pinataHeaders,
        ...formData.getHeaders(),
      },
    }
  );

  return response.data.IpfsHash;
}

async function main() {
  if (!PINATA_API_KEY || !PINATA_SECRET_KEY) {
    console.error("❌ Set PINATA_API_KEY and PINATA_SECRET_KEY in .env");
    process.exit(1);
  }

  console.log("📦 Uploading NFT metadata to Pinata (IPFS)...\n");

  // Upload a wrapper folder by uploading individual JSONs
  // In production, you'd upload as a folder for a single CID
  const hashes = [];

  for (let i = 1; i <= TOTAL_TOKENS; i++) {
    const metadata = {
      name: `Bont Collection #${i}`,
      description:
        "A unique digital collectible from the Bont Collection, minted on the Ethereum Sepolia testnet.",
      image: `ipfs://${IMAGE_CID}`,
      attributes: [
        { trait_type: "Edition", value: `${i}` },
        { trait_type: "Collection", value: "Bont" },
        { trait_type: "Blockchain", value: "Ethereum" },
        { trait_type: "Network", value: "Sepolia" },
      ],
    };

    try {
      const hash = await uploadJSON(metadata, `${i}`);
      hashes.push({ tokenId: i, hash });
      console.log(`  ✅ Token #${i} → ipfs://${hash}`);
    } catch (err) {
      console.error(`  ❌ Token #${i} failed:`, err.message);
    }
  }

  console.log(`\n📋 Uploaded ${hashes.length}/${TOTAL_TOKENS} metadata files.`);
  console.log("\n⚠️  Note: For production, upload all files as a single IPFS folder");
  console.log("   so you get one CID to use as BASE_TOKEN_URI.");
  console.log("\n   Individual CIDs are listed above for reference.");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
