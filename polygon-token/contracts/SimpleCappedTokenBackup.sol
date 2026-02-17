/**
 * SPDX-License-Identifier: MIT
 */
pragma solidity ^0.8.20;

contract SimpleCappedToken {

    // =========================
    // TOKEN INFO
    // =========================

    string public constant name = "Teth";
    string public constant symbol = "USDT";
    uint8 public constant decimals = 6;

    uint256 public constant MAX_SUPPLY = 10_000_000 * 10**6;

    uint256 public totalSupply;

    address public owner;

    mapping(address => uint256) public balanceOf;

    // =========================
    // EVENTS (VERY IMPORTANT FOR BACKEND)
    // =========================

    event Transfer(address indexed from, address indexed to, uint256 value);

    event Mint(
        address indexed to,
        uint256 amount,
        uint256 newTotalSupply,
        uint256 remainingSupply,
        uint256 timestamp
    );

    event Burn(
        address indexed from,
        uint256 amount,
        uint256 newTotalSupply,
        uint256 timestamp
    );

    event OwnershipTransferred(
        address indexed oldOwner,
        address indexed newOwner
    );

    // =========================
    // MODIFIER
    // =========================

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner allowed");
        _;
    }

    // =========================
    // CONSTRUCTOR
    // =========================

    constructor() {
        owner = msg.sender;
        emit OwnershipTransferred(address(0), owner);
    }

    // =========================
    // TRANSFER
    // =========================

    function transfer(address to, uint256 amount)
        external
        returns (bool)
    {
        require(to != address(0), "Invalid address");
        require(balanceOf[msg.sender] >= amount, "Insufficient balance");

        balanceOf[msg.sender] -= amount;
        balanceOf[to] += amount;

        emit Transfer(msg.sender, to, amount);

        return true;
    }

    // =========================
    // MINT (FOR YOUR SOFTWARE)
    // =========================

    function mint(address to, uint256 amount)
        external
        onlyOwner
        returns (bool)
    {
        require(to != address(0), "Invalid address");

        uint256 newSupply = totalSupply + amount;

        require(newSupply <= MAX_SUPPLY, "Max supply exceeded");

        totalSupply = newSupply;

        balanceOf[to] += amount;

        emit Transfer(address(0), to, amount);

        emit Mint(
            to,
            amount,
            totalSupply,
            MAX_SUPPLY - totalSupply,
            block.timestamp
        );

        return true;
    }

    // =========================
    // BURN
    // =========================

    function burn(uint256 amount)
        external
        returns (bool)
    {
        require(balanceOf[msg.sender] >= amount, "Insufficient balance");

        balanceOf[msg.sender] -= amount;

        totalSupply -= amount;

        emit Transfer(msg.sender, address(0), amount);

        emit Burn(
            msg.sender,
            amount,
            totalSupply,
            block.timestamp
        );

        return true;
    }

    // =========================
    // OWNER CONTROL
    // =========================

    function transferOwnership(address newOwner)
        external
        onlyOwner
    {
        require(newOwner != address(0), "Invalid address");

        emit OwnershipTransferred(owner, newOwner);

        owner = newOwner;
    }

    // =========================
    // BACKEND HELPER FUNCTIONS
    // =========================

    function remainingSupply()
        external
        view
        returns (uint256)
    {
        return MAX_SUPPLY - totalSupply;
    }

    function getTokenInfo()
        external
        view
        returns (
            string memory,
            string memory,
            uint8,
            uint256,
            uint256,
            uint256
        )
    {
        return (
            name,
            symbol,
            decimals,
            totalSupply,
            MAX_SUPPLY,
            MAX_SUPPLY - totalSupply
        );
    }
}









