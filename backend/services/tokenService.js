import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const owner = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

// Minimal ABI
const abi = [
  "function mint(address to, uint256 value) external"
];

const tokenContract = new ethers.Contract(
  process.env.TOKEN_ADDRESS,
  abi,
  owner
);

// ✅ Correct mint function for 6 decimals
export const mintToken = async (to, amount) => {
  // 🔑 6 DECIMAL CONVERSION
  const value = ethers.parseUnits(amount.toString(), 6);

  const tx = await tokenContract.mint(to, value);
  const receipt = await tx.wait();

  return {
    txHash: receipt.hash,
    blockNumber: receipt.blockNumber,
    mintedTo: to,
    mintedAmount: amount, // human readable
    mintedBy: owner.address
  };
};
