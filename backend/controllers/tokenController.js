import { ethers } from "ethers";
import { mintToken } from "../services/tokenService.js";
import pool from "../config/db.js";

/*
 * MINT TOKENS (UNLIMITED | 6 DECIMALS)
 */
export const mint = async (req, res) => {
  try {
    const { to, amount } = req.body;

    // 🔹 Address validation
    if (!ethers.isAddress(to)) {
      return res.status(400).json({
        success: false,
        error: "Invalid wallet address"
      });
    }

    // 🔹 Amount validation
    if (
      amount === undefined ||
      amount === null ||
      isNaN(amount) ||
      Number(amount) <= 0
    ) {
      return res.status(400).json({
        success: false,
        error: "Invalid mint amount"
      });
    }

    // 🔹 Optional safety limit (human-readable)
    if (Number(amount) > 1_000_000_000) {
      return res.status(400).json({
        success: false,
        error: "Mint amount too large"
      });
    }

    // 1️⃣ Mint on blockchain (6 decimals handled inside mintToken)
    const {
      txHash,
      blockNumber,
      mintedBy,
      mintedAmount
    } = await mintToken(to, amount);

    // 2️⃣ Save mint record in DB (STORE HUMAN VALUE)
    await pool.execute(
      `
      INSERT INTO mint_transactions
      (
        token_address,
        receiver_wallet,
        minted_amount,
        tx_hash,
        block_number,
        minted_by,
        network,
        status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        process.env.TOKEN_ADDRESS,
        to,
        mintedAmount,      // ✅ human readable (e.g. 100.25)
        txHash,
        blockNumber,
        mintedBy,
        "bsc-mainnet",
        "SUCCESS"
      ]
    );

    // 3️⃣ API response
    res.json({
      success: true,
      message: "Token minted successfully",
      txHash,
      mintedTo: to,
      amount: mintedAmount,
      decimals: 6
    });

  } catch (error) {
    console.error("Mint Error:", error);

    res.status(500).json({
      success: false,
      error: error.reason || error.message || "Mint failed"
    });
  }
};

/*
 * GET MINT HISTORY
 */
export const getMintHistory = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 100);
    const offset = (page - 1) * limit;

    // 🔥 INLINE integers (SAFE after Number())
    const sql = `
      SELECT
        id,
        token_address,
        receiver_wallet,
        minted_amount,
        tx_hash,
        block_number,
        minted_by,
        network,
        status,
        created_at
      FROM mint_transactions
      ORDER BY id DESC
      LIMIT ${offset}, ${limit}
    `;

    const [rows] = await pool.query(sql);

    const [[countResult]] = await pool.query(
      `SELECT COUNT(*) AS total FROM mint_transactions`
    );

    res.json({
      success: true,
      decimals: 6,
      data: rows,
      pagination: {
        page,
        limit,
        total: countResult.total,
        totalPages: Math.ceil(countResult.total / limit),
      },
    });

  } catch (error) {
    console.error("History Fetch Error:", error);

    res.status(500).json({
      success: false,
      error: "Failed to fetch mint history",
    });
  }
};