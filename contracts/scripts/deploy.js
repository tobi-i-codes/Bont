const hre = require("hardhat");

async function main() {
  const baseURI = process.env.BASE_TOKEN_URI || "ipfs://YOUR_METADATA_CID/";

  console.log("Deploying NFTCollection...");
  console.log(`  Network:  ${hre.network.name}`);
  console.log(`  Base URI: ${baseURI}`);

  const NFTCollection = await hre.ethers.getContractFactory("NFTCollection");
  const nft = await NFTCollection.deploy(baseURI);

  await nft.waitForDeployment();

  const address = await nft.getAddress();

  console.log("\n✅ NFTCollection deployed successfully!");
  console.log(`   Contract address: ${address}`);
  console.log(`   Explorer: https://sepolia.etherscan.io/address/${address}`);
  console.log("\n📋 Next steps:");
  console.log(`   1. Copy the contract address to your frontend .env.local`);
  console.log(`   2. Set NEXT_PUBLIC_CONTRACT_ADDRESS=${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
