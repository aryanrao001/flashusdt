import { ethers } from "ethers";
import { transferToken } from "../services/tokenTransferService.js";

export const transfer = async (req, res) => {
  try {
    const { to, amount } = req.body;

    if (!ethers.isAddress(to)) {
      return res.status(400).json({ error: "Invalid receiver address" });
    }

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({ error: "Invalid amount" });
    }

    const result = await transferToken(to, amount);

    res.json({
      success: true,
      message: "Token transferred successfully",
      txHash: result.txHash,
    });

  } catch (error) {
    console.error("Transfer Error:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
