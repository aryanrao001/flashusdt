import React from "react";
import { NavLink } from "react-router-dom";
import Userlayout from "../components/Userlayout";

/* ===== DUMMY DATA ===== */
const config = {
    app_title: "USDT Wallet Manager",
    welcome_message: "Manage your USDT across multiple networks",
};

const userWallet = {
    address: "0x9dF12A9E3cA18fA219F",
    balances: {
        TRC20: 1250.5,
        ERC20: 3420.75,
        BEP20: 890.25,
    },
};

const recentTx = [
    {
        id: 1,
        network: "ERC20",
        status: "success",
        amount: 500,
        duration_minutes: 30,
        created_at: "2026-01-29T10:20:00",
    },
    {
        id: 2,
        network: "TRC20",
        status: "pending",
        amount: 300,
        duration_minutes: 60,
        created_at: "2026-01-28T18:10:00",
    },
];

const stats = {
    pending: 1,
    success: 4,
    failed: 0,
    expired: 0,
};

/* ===== COLORS ===== */
const networkColor = {
    TRC20: "text-rose-400 bg-rose-400/20",
    ERC20: "text-cyan-400 bg-cyan-400/20",
    BEP20: "text-yellow-400 bg-yellow-400/20",
};

const statusColor = {
    pending: "text-orange-400",
    success: "text-emerald-400",
    failed: "text-rose-400",
    expired: "text-slate-400",
};

export default function Dashboard() {
    const totalBalance = Object.values(userWallet.balances).reduce(
        (a, b) => a + b,
        0
    );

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

                {/* TOTAL BALANCE */}
                <div className="rounded-3xl p-10 mb-10
          bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-purple-600/20
          border border-white/10 backdrop-blur-xl shadow-2xl">
                    <p className="text-sm text-slate-400 mb-2">
                        Total Balance
                    </p>
                    <h2 className="text-5xl font-extrabold text-white mb-4">
                        ${totalBalance.toFixed(2)}
                    </h2>
                    <div className="inline-block px-4 py-2 rounded-lg bg-black/40
                          text-xs font-mono text-slate-300">
                        {userWallet.address}
                    </div>
                </div>

                {/* NETWORK BALANCES */}
                <div className="grid md:grid-cols-3 gap-6 mb-10">
                    {Object.entries(userWallet.balances).map(([net, bal]) => (
                        <div
                            key={net}
                            className="bg-white/5 backdrop-blur-xl
                         border border-white/10 rounded-2xl p-6
                         hover:border-cyan-400/30 transition"
                        >
                            <div className="flex justify-between items-center mb-3">
                                <span
                                    className={`px-3 py-1 rounded-full text-xs font-bold ${networkColor[net]}`}
                                >
                                    {net}
                                </span>
                                <span className="text-2xl font-bold text-white">
                                    ${bal.toFixed(2)}
                                </span>
                            </div>
                            <p className="text-xs text-slate-400">
                                {net} Network
                            </p>
                        </div>
                    ))}
                </div>

                {/* STATS */}
                <div className="grid md:grid-cols-4 gap-6 mb-10">
                    {Object.entries(stats).map(([key, val]) => (
                        <div
                            key={key}
                            className="bg-white/5 backdrop-blur-xl
                         border border-white/10 rounded-2xl p-6
                         text-center"
                        >
                            <div className={`text-4xl font-bold mb-1 ${statusColor[key]}`}>
                                {val}
                            </div>
                            <div className="text-xs uppercase tracking-widest text-slate-400">
                                {key}
                            </div>
                        </div>
                    ))}
                </div>

                {/* RECENT TRANSACTIONS */}
                <div className="bg-white/5 backdrop-blur-xl
                        border border-white/10 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-6">
                        Recent Transactions
                    </h3>

                    <div className="space-y-4">
                        {recentTx.map((tx) => (
                            <div
                                key={tx.id}
                                className="flex justify-between items-center
                           bg-black/40 rounded-xl p-4
                           border border-white/5"
                            >
                                <div>
                                    <div className="flex gap-2 mb-1">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-bold ${networkColor[tx.network]}`}
                                        >
                                            {tx.network}
                                        </span>
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-bold ${statusColor[tx.status]}`}
                                        >
                                            {tx.status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-400">
                                        {new Date(tx.created_at).toLocaleString()}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="font-bold text-white">
                                        ${tx.amount.toFixed(2)}
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        {tx.duration_minutes} min lock
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
