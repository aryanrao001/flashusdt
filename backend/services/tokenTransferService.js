import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

// ⚠️ sender wallet (custodial user wallet or admin wallet)
const sender = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

const abi = [
  "function transfer(address to, uint256 amount) returns (bool)",
  "function decimals() view returns (uint8)"
];

const tokenContract = new ethers.Contract(
  process.env.TOKEN_ADDRESS,
  abi,
  sender
);

export const transferToken = async (to, amount) => {
  const decimals = await tokenContract.decimals();
  const value = ethers.parseUnits(amount.toString(), decimals);

  const tx = await tokenContract.transfer(to, value);
  const receipt = await tx.wait();

  return {
    txHash: receipt.hash,
    blockNumber: receipt.blockNumber,
    from: sender.address
  };
};
