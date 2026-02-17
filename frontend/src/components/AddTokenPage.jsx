import React, { useEffect, useState } from "react";

/* ================= CONFIG ================= */

const TOKEN_ADDRESS =
  "0x819711E74eAC6F45332748581c8d057BA6627a95";

const TOKEN_SYMBOL = "USDT";

const TOKEN_DECIMALS = 6;

const TOKEN_IMAGE =
  "https://inv.webloxic.cloud/usdtlogo.png";

const BSC_CHAIN = {
  chainId: "0x38",
  chainName: "BNB Smart Chain",
  nativeCurrency: {
    name: "BNB",
    symbol: "BNB",
    decimals: 18,
  },
  rpcUrls: ["https://bsc-dataseed.binance.org/"],
  blockExplorerUrls: ["https://bscscan.com"],
};

/* ================= COMPONENT ================= */

export default function AddTokenPage() {

  const [status, setStatus] =
    useState("Initializing...");

  const [error, setError] =
    useState("");

  /* ================= DETECTION ================= */

  const isMobile =
    /Android|iPhone|iPad|iPod/i
      .test(navigator.userAgent);

  const hasEthereum =
    typeof window !== "undefined" &&
    window.ethereum;

  const isMetaMask =
    hasEthereum &&
    window.ethereum.isMetaMask;

  /* ================= CURRENT URL ================= */

  const currentUrl =
    window.location.hostname +
    window.location.pathname +
    window.location.search;

  const metamaskDeepLink =
    "https://metamask.app.link/dapp/" +
    currentUrl;

  /* ================= REDIRECT MOBILE ================= */

  useEffect(() => {

    if (isMobile && !isMetaMask) {

      setStatus("Opening MetaMask App...");

      setTimeout(() => {

        window.location.href =
          metamaskDeepLink;

      }, 500);

      return;
    }

    if (isMetaMask) {

      setStatus("MetaMask detected");

      setTimeout(() => {

        importToken();

      }, 1200);

    }

  }, []);

  /* ================= IMPORT FUNCTION ================= */

  const importToken = async () => {

    try {

      const ethereum =
        window.ethereum;

      if (!ethereum) {

        setStatus(
          "MetaMask not available"
        );

        return;

      }

      setStatus("Connecting wallet...");

      await ethereum.request({
        method: "eth_requestAccounts",
      });

      /* WAIT FOR MOBILE PROVIDER */

      await new Promise(resolve =>
        setTimeout(resolve, 600)
      );

      setStatus("Switching network...");

      const chainId =
        await ethereum.request({
          method: "eth_chainId",
        });

      if (
        chainId !== BSC_CHAIN.chainId
      ) {

        try {

          await ethereum.request({

            method:
              "wallet_switchEthereumChain",

            params: [
              {
                chainId:
                  BSC_CHAIN.chainId,
              },
            ],

          });

        }
        catch {

          await ethereum.request({

            method:
              "wallet_addEthereumChain",

            params: [BSC_CHAIN],

          });

        }

      }

      setStatus("Importing token...");

      /* MOBILE SAFE JSON */

      const added =
        await ethereum.request({

          method:
            "wallet_watchAsset",

          params: {

            type: "ERC20",

            options: {

              address:
                TOKEN_ADDRESS,

              symbol:
                TOKEN_SYMBOL,

              decimals:
                TOKEN_DECIMALS,

              image:
                isMobile
                  ? undefined
                  : TOKEN_IMAGE,

            },

          },

        });

      if (added) {

        setStatus(
          "Token imported successfully ✅"
        );

      }
      else {

        setStatus(
          "User rejected import"
        );

      }

    }
    catch (err) {

      console.error(err);

      setStatus("Import failed ❌");

      setError(
        JSON.stringify(err, null, 2)
      );

    }

  };

  /* ================= UI ================= */

  return (

    <div style={container}>

      <div style={card}>

        <h2>
          Import {TOKEN_SYMBOL}
        </h2>

        <p style={small}>
          {TOKEN_ADDRESS}
        </p>

        {/* Desktop Button */}

        {!isMobile && (

          <button
            style={button}
            onClick={importToken}
          >
            Import Token
          </button>

        )}

        {/* Mobile fallback */}

        {isMobile && !isMetaMask && (

          <a
            href={metamaskDeepLink}
            style={button}
          >
            Open in MetaMask
          </a>

        )}

        <div style={statusBox}>
          Status: {status}
        </div>

        {error && (

          <div style={errorBox}>
            {error}
          </div>

        )}

      </div>

    </div>

  );

}

/* ================= STYLES ================= */

const container = {

  minHeight: "100vh",

  background: "#0f172a",

  display: "flex",

  justifyContent: "center",

  alignItems: "center",

  color: "#fff",

};

const card = {

  background: "#1e293b",

  padding: "30px",

  borderRadius: "12px",

  width: "400px",

  textAlign: "center",

};

const small = {

  fontSize: "12px",

  wordBreak: "break-all",

};

const button = {

  display: "block",

  padding: "12px",

  marginTop: "15px",

  background: "#22c55e",

  borderRadius: "8px",

  color: "#fff",

  textDecoration: "none",

  border: "none",

};

const statusBox = {

  marginTop: "15px",

  padding: "10px",

  background: "#334155",

  borderRadius: "8px",

};

const errorBox = {

  marginTop: "10px",

  padding: "10px",

  background: "#7f1d1d",

  borderRadius: "8px",

  fontSize: "11px",

  whiteSpace: "pre-wrap",

};
