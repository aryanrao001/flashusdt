import React from "react";
import { NavLink } from "react-router-dom";
import Userlayout from "../components/Userlayout";

/* ===== DUMMY DATA ===== */
const config = {
    app_title: "USDT Wallet Manager",
    welcome_message: "Manage your USDT across multiple networks",
};

const transactions = [
    {
        id: "tx1",
        created_at: "2026-01-29T10:20:00",
        network: "ERC20",
        to_address: "0x9df12a9e3ca18fa219f...",
        amount: 500,
        duration_minutes: 30,
        status: "pending",
    },
    {
        id: "tx2",
        created_at: "2026-01-28T18:10:00",
        network: "TRC20",
        to_address: "TQx9df12a9e3ca18fa...",
        amount: 300,
        duration_minutes: 60,
        status: "success",
    },
];

/* ===== BADGES ===== */
const networkBadge = {
    TRC20: "bg-rose-400/20 text-rose-300",
    ERC20: "bg-cyan-400/20 text-cyan-300",
    BEP20: "bg-yellow-400/20 text-yellow-300",
};

const statusBadge = {
    pending: "bg-orange-400/20 text-orange-300",
    success: "bg-emerald-400/20 text-emerald-300",
    failed: "bg-red-400/20 text-red-300",
    expired: "bg-gray-400/20 text-gray-300",
};

export default function Transactions() {
    const sortedTx = [...transactions].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );

    const handleComplete = (id) => {
        alert(`Complete transaction ${id} (demo)`);
    };

    return (
        <div className="min-h-screen bg-[#0b1220] text-slate-200">
            <div className="max-w-7xl mx-auto px-8 py-10">

                {/* HEADER */}
                <div className="mb-10">
                    <h1 className="text-3xl font-bold text-white">
                        {config.app_title}
                    </h1>
                    <p className="text-slate-400 mt-1">
                        {config.welcome_message}
                    </p>
                </div>

                {/* NAV TABS */}
                <Userlayout/>
                
                {/* TABLE CARD */}
                <div className="bg-white/5 backdrop-blur-xl
                        border border-white/10 rounded-3xl shadow-xl">

                    {/* TITLE */}
                    <div className="flex justify-between items-center p-6 border-b border-white/10">
                        <h2 className="text-lg font-semibold text-white">
                            All Transactions
                        </h2>
                        <span className="text-sm text-slate-400">
                            Total: {transactions.length}
                        </span>
                    </div>

                    {/* EMPTY STATE */}
                    {sortedTx.length === 0 ? (
                        <div className="text-center py-24 text-slate-400">
                            <div className="text-6xl mb-4">📋</div>
                            <p className="text-lg font-semibold text-white mb-1">
                                No transactions yet
                            </p>
                            <p className="text-sm mb-8">
                                Your transaction history will appear here
                            </p>
                            <NavLink
                                to="/transfer"
                                className="inline-block px-8 py-3 rounded-xl font-semibold text-white
                           bg-gradient-to-r from-cyan-500 to-blue-600
                           shadow-lg shadow-cyan-500/30"
                            >
                                Create First Transfer
                            </NavLink>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="text-slate-400 border-b border-white/10">
                                        <th className="text-left px-6 py-4">Date</th>
                                        <th className="text-left px-6 py-4">Network</th>
                                        <th className="text-left px-6 py-4">To Address</th>
                                        <th className="text-right px-6 py-4">Amount</th>
                                        <th className="text-center px-6 py-4">Duration</th>
                                        <th className="text-center px-6 py-4">Status</th>
                                        <th className="text-center px-6 py-4">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {sortedTx.map((tx) => (
                                        <tr
                                            key={tx.id}
                                            className="border-b border-white/5 hover:bg-white/5 transition"
                                        >
                                            <td className="px-6 py-4">
                                                {new Date(tx.created_at).toLocaleString()}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${networkBadge[tx.network]}`}>
                                                    {tx.network}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 font-mono text-xs text-slate-400 max-w-xs truncate">
                                                {tx.to_address}
                                            </td>

                                            <td className="px-6 py-4 text-right font-semibold text-white">
                                                ${tx.amount.toFixed(2)}
                                            </td>

                                            <td className="px-6 py-4 text-center text-slate-400">
                                                {tx.duration_minutes} min
                                            </td>

                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusBadge[tx.status]}`}>
                                                    {tx.status}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-center">
                                                {tx.status === "pending" ? (
                                                    <button
                                                        onClick={() => handleComplete(tx.id)}
                                                        className="px-4 py-1.5 rounded-lg text-xs font-semibold
                                       bg-emerald-500/20 text-emerald-300
                                       hover:bg-emerald-500/30 transition"
                                                    >
                                                        Complete
                                                    </button>
                                                ) : (
                                                    <span className="text-slate-500 text-xs">—</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
