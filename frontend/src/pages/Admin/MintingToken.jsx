import axios from "axios";
import React, { useState, useContext, useEffect } from "react";
import Swal from "sweetalert2";
import { ethers } from "ethers";
import { AppContext } from "../../context/Context";
import AdminLayout from "../../components/AdminLayout";

const flashBaseUrl =
  import.meta.env.VITE_FRONTEND_URL || window.location.origin;

const MintingToken = () => {
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const { csrfToken, fetchCsrf } = useContext(AppContext);

  /* ================= FETCH HISTORY ================= */
  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/token/history`, {
        withCredentials: true,
      });

      if (res.data.success) {
        setHistory(res.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch history");
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);



  const handleCopyFlashLink = (amount, hash) => {
    const flashLink = `${flashBaseUrl}/flash?${amount}/${hash}`;

    navigator.clipboard.writeText(flashLink).then(() => {
      Swal.fire({
        icon: "success",
        title: "Link Copied!",
        text: "Flash link has been copied to clipboard",
        timer: 2000,
        showConfirmButton: false,
        background: "#020617",
        color: "#e5e7eb",
      });
    }).catch(() => {
      Swal.fire({
        icon: "error",
        title: "Copy Failed",
        text: "Unable to copy link",
        background: "#020617",
        color: "#e5e7eb",
      });
    });
  };

  /* ================= MINT FUNCTION ================= */
  const handleMint = async () => {
    if (!ethers.isAddress(to)) {
      return Swal.fire({
        icon: "error",
        title: "Invalid Address",
        text: "Please enter a valid wallet address",
        background: "#020617",
        color: "#e5e7eb",
      });
    }

    if (!amount || Number(amount) <= 0) {
      return Swal.fire({
        icon: "warning",
        title: "Invalid Amount",
        text: "Mint amount must be greater than 0",
        background: "#020617",
        color: "#e5e7eb",
      });
    }

    try {
      setLoading(true);

      Swal.fire({
        title: "Minting Token",
        text: "Transaction is being sent to BSC...",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
        background: "#020617",
        color: "#e5e7eb",
      });

      if (!csrfToken) {
        await fetchCsrf();
      }

      const res = await axios.post(
        `${backendUrl}/api/token/mint`,
        {
          to,
          amount: Number(amount),
        },
        {
          withCredentials: true,
          headers: { "X-CSRF-Token": csrfToken },
        }
      );

      const data = res.data;

      if (data.success) {
        Swal.fire({
          icon: "success",
          title: "Mint Successful",
          html: `
            <p><b>Amount:</b> ${amount}</p>
            <p><b>TX Hash:</b><br/>
              <a href="https://bscscan.com/tx/${data.txHash}" target="_blank" style="color:#60a5fa">
                ${data.txHash}
              </a>
            </p>
          `,
          background: "#020617",
          color: "#e5e7eb",
        });

        setTo("");
        setAmount("");
        fetchHistory();
      } else {
        Swal.fire({
          icon: "error",
          title: "Mint Failed",
          text: data.error || "Unknown error",
          background: "#020617",
          color: "#e5e7eb",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: err.response?.data?.error || "Error while minting token",
        background: "#020617",
        color: "#e5e7eb",
      });
    } finally {
      setLoading(false);
      Swal.close();
    }
  };

  const normalizeAmount = (value) => {
    if (!value) return value;
    const parts = value.split(".");
    if (parts.length === 1) return value;
    return parts[0] + "." + parts[1].slice(0, 6);
  };

  return (
    <div className="bg-[#060b18] text-slate-200 max-w-7xl mx-auto px-8 py-8">
      <AdminLayout />

      {/* ================= MINT CARD ================= */}
      <div style={card}>
        <h2 style={title}>Mint Token (BSC)</h2>

        <div style={field}>
          <label>Receiver Wallet</label>
          <input
            value={to}
            onChange={(e) => setTo(e.target.value.trim())}
            placeholder="0x..."
            style={input}
          />
        </div>

        <div style={field}>
          <label>Amount (Human Readable)</label>
          <input
            type="number"
            min="0"
            step="0.000001"
            value={amount}
            onChange={(e) => setAmount(normalizeAmount(e.target.value))}
            placeholder="100.000000"
            style={input}
          />
        </div>

        <button
          onClick={handleMint}
          disabled={loading}
          style={{ ...button, opacity: loading ? 0.6 : 1 }}
        >
          {loading ? "Minting..." : "Mint Token"}
        </button>
      </div>

      {/* ================= HISTORY ================= */}
      <div style={historyCard}>
        <h3 style={subTitle}>Mint Transaction History</h3>

        {history.length === 0 ? (
          <p style={{ color: "#94a3b8" }}>No transactions yet.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={table}>
              <thead>
                <tr>
                  <th>Wallet</th>
                  <th>Amount</th>
                  <th>Tx Hash</th>
                  <th>Flash Link</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {history.map((h, i) => (
                  <tr key={i}>
                    <td>
                      {h.receiver_wallet.slice(0, 6)}...
                      {h.receiver_wallet.slice(-4)}
                    </td>

                    <td>{h.minted_amount}</td>

                    <td>
                      <a
                        href={`https://bscscan.com/tx/${h.tx_hash}`}
                        target="_blank"
                        style={{ color: "#60a5fa" }}
                      >
                        {h.tx_hash.slice(0, 10)}...
                      </a>
                    </td>

                    <td>
                      <button
                        onClick={() => handleCopyFlashLink(h.minted_amount, h.tx_hash)}
                        style={{
                          background: "transparent",
                          border: "none",
                          color: "#22c55e",
                          fontWeight: "600",
                          cursor: "pointer",
                          textDecoration: "underline",
                          padding: 0,
                        }}
                      >
                        Copy Flash Link
                      </button>
                    </td>

                    <td>
                      {new Date(h.created_at).toLocaleString()}
                    </td>

                    <td>
                      {new Date(h.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

/* ===================== STYLES ===================== */
const card = {
  background: "#020617",
  borderRadius: "14px",
  padding: "30px",
  marginBottom: "30px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
};

const historyCard = {
  background: "#020617",
  borderRadius: "14px",
  padding: "25px",
  boxShadow: "0 15px 35px rgba(0,0,0,0.5)",
};

const title = { marginBottom: "20px", color: "#c7d2fe" };
const subTitle = { marginBottom: "15px", color: "#a5b4fc" };
const field = { marginBottom: "15px" };

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "5px",
  borderRadius: "8px",
  border: "1px solid #334155",
  background: "#020617",
  color: "#e5e7eb",
};

const button = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  background: "linear-gradient(90deg, #6366f1, #3b82f6)",
  border: "none",
  borderRadius: "10px",
  color: "#fff",
  fontWeight: "600",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

export default MintingToken;
