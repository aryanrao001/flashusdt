// require("@nomicfoundation/hardhat-toolbox");
// require("dotenv").config();

// module.exports = {
//   solidity: "0.8.20",

//   networks: {
//     // 🔵 BSC MAINNET
//     bsc: {
//       url: "https://bsc-dataseed.binance.org/",
//       accounts: [process.env.PRIVATE_KEY],
//       chainId: 56,
//     },

//     // 🟡 BSC TESTNET (optional but recommended)
//     bscTestnet: {
//       url: "https://data-seed-prebsc-1-s1.binance.org:8545/",
//       accounts: [process.env.PRIVATE_KEY],
//       chainId: 97,
//     },
//   },
// };

require("@nomicfoundation/hardhat-toolbox");
require("@nomicfoundation/hardhat-verify");
require("dotenv").config();

const PRIVATE_KEY = process.env.PRIVATE_KEY;
const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY;

module.exports = {

    solidity: {
        version: "0.8.20",
        settings: {
            optimizer: {
                enabled: true,
                runs: 200
            }
        }
    },

    networks: {

        bsc: {
            url: "https://bsc-dataseed.binance.org/",
            accounts: [PRIVATE_KEY],
            chainId: 56
        },

        bscTestnet: {
            url: "https://data-seed-prebsc-1-s1.binance.org:8545/",
            accounts: [PRIVATE_KEY],
            chainId: 97
        }

    },

    etherscan: {
        apiKey: ETHERSCAN_API_KEY
    }

};



// require("@nomicfoundation/hardhat-toolbox");
// require("dotenv").config();

// module.exports = {
//   solidity: "0.8.20",
//   networks: {
//     bsc: {
//       url: process.env.BSC_RPC,
//       accounts: [process.env.PRIVATE_KEY],
//     },
//   },
//   etherscan: {
//     apiKey: process.env.BSCSCAN_API_KEY,
//   },
// };
