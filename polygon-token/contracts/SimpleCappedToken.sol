// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract FlashUSDT {

    string public name = "Teth";
    string public symbol = "FUSDT";
    uint8 public decimals = 6;

    uint256 public totalSupply;
    uint256 public constant MAX_SUPPLY = 100_000_000 * 10**6;

    address public owner;

    mapping(address => uint256) private balances;
    mapping(address => mapping(address => uint256)) private allowances;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
    event Mint(address indexed to, uint256 amount);
    event OwnershipTransferred(address indexed oldOwner, address indexed newOwner);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    // ================= ERC20 =================

    function balanceOf(address account) public view returns (uint256) {
        return balances[account];
    }

    function transfer(address to, uint256 amount) public returns (bool) {

        require(balances[msg.sender] >= amount, "Low balance");

        balances[msg.sender] -= amount;
        balances[to] += amount;

        emit Transfer(msg.sender, to, amount);

        return true;
    }

    function approve(address spender, uint256 amount) public returns (bool) {

        allowances[msg.sender][spender] = amount;

        emit Approval(msg.sender, spender, amount);

        return true;
    }

    function allowance(address _owner, address spender) public view returns (uint256) {

        return allowances[_owner][spender];
    }

    function transferFrom(address from, address to, uint256 amount) public returns (bool) {

        require(allowances[from][msg.sender] >= amount, "Allowance exceeded");
        require(balances[from] >= amount, "Balance low");

        allowances[from][msg.sender] -= amount;

        balances[from] -= amount;
        balances[to] += amount;

        emit Transfer(from, to, amount);

        return true;
    }

    // ================= MINT =================

    function mint(address to, uint256 amount) public onlyOwner {

        require(totalSupply + amount <= MAX_SUPPLY, "Max supply exceeded");

        balances[to] += amount;
        totalSupply += amount;

        emit Mint(to, amount);
        emit Transfer(address(0), to, amount);
    }

    // ================= OWNER =================

    function transferOwnership(address newOwner) public onlyOwner {

        require(newOwner != address(0), "Zero address");

        owner = newOwner;

        emit OwnershipTransferred(msg.sender, newOwner);
    }

}