import React, { useState, useContext } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import Userlayout from "../components/Userlayout";
import { AppContext } from "../context/Context";

export default function Transfer() {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const { csrfToken, fetchCsrf } = useContext(AppContext);

  const isValid = recipient && amount > 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;

    try {
      if (!csrfToken) await fetchCsrf();

      const confirm = await Swal.fire({
        title: "Confirm Transfer",
        html: `
          <p><b>Amount:</b> ${amount} POL</p>
          <p style="word-break:break-all"><b>To:</b><br/>${recipient}</p>
        `,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, Transfer",
        cancelButtonText: "Cancel",
        background: "#020617",
        color: "#e5e7eb",
      });

      if (!confirm.isConfirmed) return;

      setLoading(true);

      Swal.fire({
        title: "Processing Transfer",
        text: "Please wait...",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
        background: "#020617",
        color: "#e5e7eb",
      });

      const res = await axios.post(
        `${backendUrl}/api/token/transfer`,
        { to: recipient, amount },
        {
          withCredentials: true,
          headers: {
            "X-CSRF-Token": csrfToken,
          },
        }
      );

      if (res.data.success) {
        Swal.fire({
          icon: "success",
          title: "Transfer Successful",
          html: `
            <p>Tokens transferred successfully</p>
            <p style="word-break:break-all;font-size:13px">
              <b>TX Hash:</b><br/>${res.data.txHash}
            </p>
          `,
          background: "#020617",
          color: "#e5e7eb",
        });

        setRecipient("");
        setAmount("");
      } else {
        throw new Error(res.data.error);
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Transfer Failed",
        text: err.message || "Something went wrong",
        background: "#020617",
        color: "#e5e7eb",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-8 py-8 max-w-7xl mx-auto bg-black text-slate-200">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1 bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
          Token Transfer
        </h1>
        <p className="text-slate-400">
          Transfer POL tokens on Polygon network
        </p>
      </div>

      <Userlayout />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* FORM */}
        <div className="lg:col-span-2 bg-[#0b1220]/90 border border-white/10 rounded-2xl p-8">
          <h2 className="text-xl font-bold mb-6 text-slate-100">
            New Transfer
          </h2>

          <form onSubmit={handleSubmit}>
            {/* RECIPIENT */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Recipient Address
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="0x..."
                className="w-full px-4 py-3 rounded-xl
                bg-[#020617] text-slate-200
                border border-white/10
                focus:outline-none focus:border-cyan-500"
                required
              />
            </div>

            {/* AMOUNT */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Amount (POL)
              </label>
              <input
                type="number"
                step="0.0001"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-3 rounded-xl
                bg-[#020617] text-slate-200
                border border-white/10
                focus:outline-none focus:border-cyan-500"
                required
              />
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={!isValid || loading}
              className="w-full py-3 rounded-xl font-semibold text-white
              bg-gradient-to-r from-cyan-500 to-indigo-600
              hover:-translate-y-0.5 transition-all
              shadow-lg shadow-cyan-500/30
              disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 mx-auto border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                "Transfer Tokens"
              )}
            </button>
          </form>
        </div>

        {/* INFO */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h4 className="text-sm font-bold text-slate-200 mb-2">
            ℹ️ Transfer Info
          </h4>
          <ul className="text-xs text-slate-400 space-y-2 list-disc list-inside">
            <li>Transfers happen on Polygon network</li>
            <li>Transaction is irreversible</li>
            <li>Gas fee is paid by platform wallet</li>
            <li>TX hash shown after success</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
