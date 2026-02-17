import React from "react";
import AdminLayout from "../../components/AdminLayout";

/* ===== DUMMY DATA (replace with backend later) ===== */
const config = {
    app_title: "USDT Wallet Manager",
    welcome_message: "Admin control & analytics dashboard",
};

const userWallet = {
    address: "0x9dF12A9E3cA18fA219F",
    balances: {
        TRC20: 1250.5,
        ERC20: 3420.75,
        BEP20: 890.25,
    },
};

const allTransactions = [
    { network: "ERC20", amount: 500 },
    { network: "TRC20", amount: 300 },
    { network: "ERC20", amount: 700 },
    { network: "BEP20", amount: 200 },
];

const networkColor = {
    TRC20: "bg-red-500",
    ERC20: "bg-indigo-500",
    BEP20: "bg-yellow-500",
};

export default function Admin() {
    const totalVolume = allTransactions.reduce(
        (sum, tx) => sum + tx.amount,
        0
    );

    const networkVolumes = {};
    allTransactions.forEach((tx) => {
        networkVolumes[tx.network] =
            (networkVolumes[tx.network] || 0) + tx.amount;
    });

    const copyAddress = () => {
        navigator.clipboard.writeText(userWallet.address);
    };

    return (
        <div className="min-h-screen bg-[#060b18] text-slate-200">
            <div className="max-w-7xl mx-auto px-8 py-8">

                {/* HEADER */}
                

                {/* NAV TABS */}
                <AdminLayout/>

                {/* STATS */}
                <div className="grid md:grid-cols-4 gap-5 mb-8">
                    <StatCard title="Total Volume" value={`$${totalVolume.toFixed(2)}`} />
                    <StatCard title="Transactions" value={allTransactions.length} />
                    <StatCard title="Active Users" value="1" />
                    <StatCard title="Networks" value={Object.keys(userWallet.balances).length} />
                </div>

                {/* NETWORK DISTRIBUTION */}
                <div className="bg-[#0b1220]/90 border border-white/10 rounded-2xl p-6 mb-8">
                    <h3 className="text-lg font-bold mb-5 text-slate-100">
                        Network Volume Distribution
                    </h3>

                    {Object.entries(networkVolumes).map(([net, vol]) => {
                        const percent = totalVolume
                            ? (vol / totalVolume) * 100
                            : 0;

                        return (
                            <div key={net} className="mb-4">
                                <div className="flex justify-between mb-2">
                                    <span className="text-xs px-3 py-1 rounded-full bg-white/10">
                                        {net}
                                    </span>
                                    <span className="text-sm font-bold">
                                        ${vol.toFixed(2)} ({percent.toFixed(1)}%)
                                    </span>
                                </div>

                                <div className="h-2 bg-white/10 rounded overflow-hidden">
                                    <div
                                        className={`${networkColor[net]} h-full`}
                                        style={{ width: `${percent}%` }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* WALLET MANAGEMENT */}
                <div className="bg-[#0b1220]/90 border border-white/10 rounded-2xl p-6">
                    <h3 className="text-lg font-bold mb-5 text-slate-100">
                        Wallet Management
                    </h3>

                    <div className="bg-black/40 rounded-xl p-5">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <p className="text-sm text-slate-400 mb-1">
                                    Main Wallet Address
                                </p>
                                <p className="font-mono text-sm bg-black/40 px-3 py-2 rounded">
                                    {userWallet.address}
                                </p>
                            </div>

                            <button
                                onClick={copyAddress}
                                className="px-4 py-2 rounded-lg text-sm font-semibold
                           bg-gradient-to-r from-cyan-500 to-indigo-600
                           text-white hover:opacity-90"
                            >
                                Copy
                            </button>
                        </div>

                        <div className="grid md:grid-cols-3 gap-4">
                            {Object.entries(userWallet.balances).map(([net, bal]) => (
                                <div
                                    key={net}
                                    className="bg-black/40 rounded-lg p-4 border border-white/10"
                                >
                                    <p className="text-xs text-slate-400 mb-1">{net}</p>
                                    <p className="text-xl font-bold text-slate-100">
                                        ${bal.toFixed(2)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

/* ===== STAT CARD ===== */
function StatCard({ title, value }) {
    return (
        <div className="rounded-xl p-5 bg-[#0b1220]/90 border border-white/10 hover:border-cyan-400/40 transition">
            <p className="text-sm text-slate-400 mb-2">{title}</p>
            <p className="text-3xl font-bold text-slate-100">{value}</p>
        </div>
    );
}
