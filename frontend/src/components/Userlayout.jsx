import React from 'react'
import { NavLink } from "react-router-dom";

const Userlayout = () => {
    return (
        <div className="bg-[#0b1220]/80  overflow-x-auto border border-white/10 rounded-xl p-2 flex gap-2 mb-6">
            {[
                { name: "Dashboard", path: "/dashboard" },
                { name: "Transfer", path: "/transfer" },
                { name: "Transactions", path: "/transactions" },
                // { name: "Admin", path: "/admin" },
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
    )
}

export default Userlayout