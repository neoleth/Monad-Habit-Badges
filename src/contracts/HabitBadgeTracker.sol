// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract HabitBadgeTracker is ERC721, Ownable {
    uint256 public nextTokenId = 1;
    
    // habitId => badge name
    mapping(uint256 => string) public badgeNames;
    // user => habitId => has badge
    mapping(address => mapping(uint256 => bool)) public hasBadge;
    
    constructor() ERC721("MonadHabitBadges", "MHB") Ownable(msg.sender) {
        // Sample badges
        badgeNames[1] = "Daily Faucet Claimer";
        badgeNames[2] = "Weekly Active User";
        badgeNames[3] = "Monad Pioneer";
    }
    
    // For Hackathon/Demo: Allows users to claim their own badges after frontend verification.
    // In a strict production environment, this should be restricted to `onlyOwner` or verified via an oracle/backend signature.
    function claimBadge(uint256 habitId) external {
        require(!hasBadge[msg.sender][habitId], "Already has this badge");
        require(bytes(badgeNames[habitId]).length > 0, "Invalid habit");
        
        uint256 tokenId = nextTokenId++;
        _safeMint(msg.sender, tokenId);
        hasBadge[msg.sender][habitId] = true;
    }
    
    // Admin minting if needed
    function mintBadge(address to, uint256 habitId) external onlyOwner {
        require(!hasBadge[to][habitId], "Already has this badge");
        require(bytes(badgeNames[habitId]).length > 0, "Invalid habit");
        uint256 tokenId = nextTokenId++;
        _safeMint(to, tokenId);
        hasBadge[to][habitId] = true;
    }
    
    // Soulbound - disable transfers for OpenZeppelin 5.x
    function _update(address to, uint256 tokenId, address auth) internal virtual override returns (address) {
        address from = _ownerOf(tokenId);
        require(from == address(0) || to == address(0), "Badges are soulbound (non-transferable)");
        return super._update(to, tokenId, auth);
    }
    
    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        return string(abi.encodePacked("https://monad-habits.app/api/badges/", _uint2str(tokenId)));
    }

    // Helper to convert uint to string
    function _uint2str(uint256 _i) internal pure returns (string memory _uintAsString) {
        if (_i == 0) return "0";
        uint256 j = _i;
        uint256 len;
        while (j != 0) {
            len++;
            j /= 10;
        }
        bytes memory bstr = new bytes(len);
        uint256 k = len;
        while (_i != 0) {
            k = k - 1;
            uint8 temp = (48 + uint8(_i - _i / 10 * 10));
            bytes1 b1 = bytes1(temp);
            bstr[k] = b1;
            _i /= 10;
        }
        return string(bstr);
    }
}
