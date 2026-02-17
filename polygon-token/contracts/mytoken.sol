// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract TestStableToken {
    // Token details
    string public name = "Tethers";
    string public symbol = "USDT";
    uint8 public decimals = 6;

    uint256 public totalSupply;
    address public owner;

    // Balances and allowances
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    // Events (ERC20 standard)
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
    event OwnershipTransferred(address indexed oldOwner, address indexed newOwner);

    // Modifier
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    // Constructor (initial mint)
    constructor(uint256 initialSupply) {
        owner = msg.sender;

        uint256 supplyWithDecimals = initialSupply * (10 ** decimals);
        totalSupply = supplyWithDecimals;
        balanceOf[msg.sender] = supplyWithDecimals;

        emit Transfer(address(0), msg.sender, supplyWithDecimals);
    }

    // Transfer tokens
    function transfer(address to, uint256 value) external returns (bool) {
        require(to != address(0), "Invalid address");
        require(balanceOf[msg.sender] >= value, "Insufficient balance");

        balanceOf[msg.sender] -= value;
        balanceOf[to] += value;

        emit Transfer(msg.sender, to, value);
        return true;
    }

    // Approve allowance
    function approve(address spender, uint256 value) external returns (bool) {
        require(spender != address(0), "Invalid spender");

        allowance[msg.sender][spender] = value;
        emit Approval(msg.sender, spender, value);
        return true;
    }

    // Transfer from allowance
    function transferFrom(address from, address to, uint256 value) external returns (bool) {
        require(to != address(0), "Invalid address");
        require(balanceOf[from] >= value, "Insufficient balance");
        require(allowance[from][msg.sender] >= value, "Allowance exceeded");

        allowance[from][msg.sender] -= value;
        balanceOf[from] -= value;
        balanceOf[to] += value;

        emit Transfer(from, to, value);
        return true;
    }

    // ✅ OWNER-ONLY MINT (FOR TESTING)
    function mint(address to, uint256 amount) external onlyOwner {
        require(to != address(0), "Invalid address");

        uint256 value = amount * (10 ** decimals);
        totalSupply += value;
        balanceOf[to] += value;

        emit Transfer(address(0), to, value);
    }

    // Burn tokens
    function burn(uint256 amount) external {
        uint256 value = amount * (10 ** decimals);
        require(balanceOf[msg.sender] >= value, "Insufficient balance");

        balanceOf[msg.sender] -= value;
        totalSupply -= value;

        emit Transfer(msg.sender, address(0), value);
    }

    // Transfer ownership
    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "Invalid owner");

        emit OwnershipTransferred(owner, newOwner);
        owner = newOwner;
    }
}
