// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import {SelfVerificationRoot} from "@selfxyz/contracts/contracts/abstract/SelfVerificationRoot.sol";
import {ISelfVerificationRoot} from "@selfxyz/contracts/contracts/interfaces/ISelfVerificationRoot.sol";

contract Supervise is SelfVerificationRoot {
    struct DataVault {
        string walrusBlobId;
        bytes32 encryptionKeyHash;
        address owner;
        address[] recipients;
        uint256 lastCheckIn;
        uint256 releaseDelay;
        uint256 createdAt;
        bool isReleased;
        string metadata;
        uint256 fileSize;
        string contentType;
    }
    
    struct CheckInRecord {
        uint256 timestamp;
        string message;
    }
    
    mapping(uint256 => DataVault) public vaults;
    mapping(address => uint256[]) public ownerVaults;
    mapping(address => uint256[]) public recipientVaults;
    mapping(uint256 => CheckInRecord[]) public checkInHistory;
    mapping(uint256 => bytes) private encryptedKeys;
    
    uint256 public vaultCounter;
    bytes32 public verificationConfigId;
    
    event VaultCreated(uint256 indexed vaultId, address indexed owner, uint256 releaseDelay);
    event CheckInRecorded(uint256 indexed vaultId, address indexed owner, uint256 timestamp);
    event VaultReleased(uint256 indexed vaultId, uint256 timestamp);
    event DataClaimed(uint256 indexed vaultId, address indexed recipient);
    
    constructor(
        address hubV2,
        string memory scopeSeed,
        bytes32 _verificationConfigId
    ) SelfVerificationRoot(hubV2, scopeSeed) {
        verificationConfigId = _verificationConfigId;
    }
    
    function createVault(
        string memory walrusBlobId,
        bytes32 encryptionKeyHash,
        bytes memory encryptedKey,
        address[] memory recipients,
        uint256 releaseDelay,
        string memory metadata,
        uint256 fileSize,
        string memory contentType
    ) external {
        require(recipients.length > 0, "Must have recipients");
        require(releaseDelay >= 1 days, "Minimum 1 day delay");
        
        vaultCounter++;
        
        DataVault storage vault = vaults[vaultCounter];
        vault.walrusBlobId = walrusBlobId;
        vault.encryptionKeyHash = encryptionKeyHash;
        vault.owner = msg.sender;
        vault.recipients = recipients;
        vault.lastCheckIn = block.timestamp;
        vault.releaseDelay = releaseDelay;
        vault.createdAt = block.timestamp;
        vault.metadata = metadata;
        vault.fileSize = fileSize;
        vault.contentType = contentType;
        
        encryptedKeys[vaultCounter] = encryptedKey;
        ownerVaults[msg.sender].push(vaultCounter);
        
        for(uint i = 0; i < recipients.length; i++) {
            recipientVaults[recipients[i]].push(vaultCounter);
        }
        
        emit VaultCreated(vaultCounter, msg.sender, releaseDelay);
    }
    
    function checkIn(uint256 vaultId, string memory message) external {
        DataVault storage vault = vaults[vaultId];
        require(vault.owner == msg.sender, "Only owner can check in");
        require(!vault.isReleased, "Vault already released");
        
        vault.lastCheckIn = block.timestamp;
        checkInHistory[vaultId].push(CheckInRecord({
            timestamp: block.timestamp,
            message: message
        }));
        
        emit CheckInRecorded(vaultId, msg.sender, block.timestamp);
    }
    
    function checkVaultStatus(uint256 vaultId) public {
        DataVault storage vault = vaults[vaultId];
        require(vault.owner != address(0), "Vault does not exist");
        
        if (!vault.isReleased && 
            block.timestamp >= vault.lastCheckIn + vault.releaseDelay) {
            vault.isReleased = true;
            emit VaultReleased(vaultId, block.timestamp);
        }
    }
    
    function claimData(uint256 vaultId) external {
        DataVault storage vault = vaults[vaultId];
        checkVaultStatus(vaultId);
        require(vault.isReleased, "Vault not yet released");
        require(isRecipient(vaultId, msg.sender), "Not authorized recipient");
        
        emit DataClaimed(vaultId, msg.sender);
    }
    
    function getDecryptionKey(uint256 vaultId) external view returns (bytes memory) {
        DataVault storage vault = vaults[vaultId];
        require(vault.isReleased, "Vault not released");
        require(isRecipient(vaultId, msg.sender), "Not authorized");
        return encryptedKeys[vaultId];
    }
    
    function isRecipient(uint256 vaultId, address user) public view returns (bool) {
        DataVault storage vault = vaults[vaultId];
        for(uint i = 0; i < vault.recipients.length; i++) {
            if(vault.recipients[i] == user) return true;
        }
        return false;
    }
    
    function getOwnerVaults(address owner) external view returns (uint256[] memory) {
        return ownerVaults[owner];
    }
    
    function getRecipientVaults(address recipient) external view returns (uint256[] memory) {
        return recipientVaults[recipient];
    }
    
    function getVaultDetails(uint256 vaultId) external view returns (DataVault memory) {
        return vaults[vaultId];
    }
    
    function customVerificationHook(
        ISelfVerificationRoot.GenericDiscloseOutputV2 memory output,
        bytes memory userData
    ) internal override {
        // Verification successful
    }
    
    function getConfigId(
        bytes32,
        bytes32,
        bytes memory
    ) public view override returns (bytes32) {
        return verificationConfigId;
    }
}