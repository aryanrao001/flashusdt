import React from 'react'
import { NavLink } from "react-router-dom";


const AdminLayout = () => {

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
    return (
        <>
            <div className="mb-8">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                    {config.app_title}
                </h1>
                <p className="text-slate-400">{config.welcome_message}</p>
            </div>
            <div className="bg-[#0b1220]/80  overflow-x-auto border border-white/10 rounded-xl p-2 flex gap-2 mb-6">
                {[
                    { name: "Admin", path: "/admin" },
                    { name: "Minting", path: "/mint" },
                    { name: "User Register", path: "/registeradmin" }

                ].map((tab) => (
                    <NavLink
                        key={tab.name}
                        to={tab.path}
                        className={({ isActive }) =>
                            `px-5 py-2 rounded-lg font-semibold text-sm transition
                      ${isActive
                                ? "text-cyan-400 border-b-2 border-cyan-400"
                                : "text-slate-400 hover:text-cyan-400"
                            }`
                        }
                    >
                        {tab.name}
                    </NavLink>
                ))}
            </div>
        </>
    )
}

export default AdminLayout