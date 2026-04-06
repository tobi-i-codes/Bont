// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Enumerable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

/// @title NFTCollection — Bont Collection
/// @notice ERC-721 NFT contract with max supply and paid minting on Sepolia
contract NFTCollection is ERC721Enumerable, Ownable {
    using Strings for uint256;

    uint256 public constant MAX_SUPPLY = 100;
    uint256 public constant MINT_PRICE = 0.01 ether;

    uint256 private _nextTokenId = 1;
    string private _baseTokenURI;

    /// @notice Emitted when an NFT is minted
    event NFTMinted(address indexed minter, uint256 indexed tokenId);

    /// @param baseTokenURI The base IPFS URI for token metadata (e.g. "ipfs://QmXyz.../")
    constructor(string memory baseTokenURI) ERC721("Bont Collection", "BONT") {
        _baseTokenURI = baseTokenURI;
    }

    /// @notice Mint a new NFT. Costs 0.01 ETH. Assigns ownership to caller.
    function mintNFT() external payable {
        require(msg.value >= MINT_PRICE, "Insufficient ETH sent");
        require(_nextTokenId <= MAX_SUPPLY, "All NFTs have been minted");

        uint256 tokenId = _nextTokenId;
        _nextTokenId++;

        _safeMint(msg.sender, tokenId);

        emit NFTMinted(msg.sender, tokenId);
    }

    /// @notice Returns the token metadata URI
    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(_ownerOf(tokenId) != address(0), "URI query for nonexistent token");

        string memory baseURI = _baseURI();
        return bytes(baseURI).length > 0
            ? string(abi.encodePacked(baseURI, tokenId.toString()))
            : "";
    }

    /// @notice Update the base metadata URI (owner only)
    function setBaseURI(string memory newBaseURI) external onlyOwner {
        _baseTokenURI = newBaseURI;
    }

    /// @notice Withdraw contract balance (owner only)
    function withdraw() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No balance to withdraw");

        (bool success, ) = payable(owner()).call{value: balance}("");
        require(success, "Withdrawal failed");
    }

    function _baseURI() internal view override returns (string memory) {
        return _baseTokenURI;
    }
}
