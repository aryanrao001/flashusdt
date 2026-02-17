import React from "react";

/* =========================
   DUMMY WALLET DATA
========================= */
const wallets = [
  {
    network: "TRC20",
    available: 4500,
    locked: 500,
  },
  {
    network: "ERC20",
    available: 3800,
    locked: 400,
  },
  {
    network: "BEP20",
    available: 3000,
    locked: 300,
  },
];

export default function Wallet() {
  return (
    <div className="container mt-4">
      <h2>My Wallet</h2>

      <div className="row mt-4">
        {wallets.map((wallet) => (
          <div className="col-md-4" key={wallet.network}>
            <div className="card p-3">
              <h5>{wallet.network}</h5>
              <p>Available: {wallet.available} USDT</p>
              <p>Locked: {wallet.locked} USDT</p>
              <hr />
              <strong>
                Total: {wallet.available + wallet.locked} USDT
              </strong>
            </div>
          </div>
        ))}
      </div>

      <div className="alert alert-info mt-4">
        Locked balance will be released after hold duration or admin approval.
      </div>
    </div>
  );
}
