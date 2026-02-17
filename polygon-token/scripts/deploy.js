// const hre = require("hardhat");

// async function main() {

//     console.log("========================================");
//     console.log("🚀 Starting Deployment...");
//     console.log("🌐 Network:", hre.network.name);
//     console.log("========================================");

//     // Get deployer
//     const [deployer] = await hre.ethers.getSigners();

//     const balance = await hre.ethers.provider.getBalance(deployer.address);

//     console.log("👤 Deployer:", deployer.address);
//     console.log("💰 Balance:", hre.ethers.formatEther(balance), "BNB");

//     // Contract factory
//     const TokenFactory = await hre.ethers.getContractFactory("SimpleCappedToken");

//     console.log("📦 Deploying SimpleCappedToken...");

//     // Deploy
//     const token = await TokenFactory.deploy();

//     // Wait deployment
//     await token.waitForDeployment();

//     const contractAddress = await token.getAddress();

//     console.log("========================================");
//     console.log("✅ Deployment Successful!");
//     console.log("📍 Contract Address:", contractAddress);
//     console.log("========================================");

//     // Wait confirmations (important for BscScan verify)
//     console.log("⏳ Waiting for confirmations...");

//     const deployTx = token.deploymentTransaction();

//     await deployTx.wait(5);

//     console.log("✅ Confirmations received");

//     // OPTIONAL: Initial mint example
//     /*
//     const mintAmount = hre.ethers.parseUnits("1000000", 6);

//     console.log("🪙 Minting initial supply...");

//     const mintTx = await token.mint(deployer.address, mintAmount);

//     await mintTx.wait();

//     console.log("✅ Initial mint completed");
//     */

//     console.log("========================================");
//     console.log("🎉 Contract Ready!");
//     console.log("========================================");

// }

// main().catch((error) => {

//     console.error("❌ Deployment failed:");
//     console.error(error);

//     process.exitCode = 1;

// });


// const hre = require("hardhat");

// async function main() {

//     console.log("Deploying FlashUSDT token...");

//     // Get deployer wallet
//     const [deployer] = await hre.ethers.getSigners();

//     console.log("Deploying from address:", deployer.address);

//     // Get contract factory
//     const FlashUSDT = await hre.ethers.getContractFactory("FlashUSDT");

//     // Deploy contract
//     const token = await FlashUSDT.deploy();

//     // Wait for deployment
//     await token.waitForDeployment();

//     const address = await token.getAddress();

//     console.log("FlashUSDT deployed to:", address);

//     console.log("Deployment complete.");

// }

// main()
// .then(() => process.exit(0))
// .catch((error) => {
//     console.error(error);
//     process.exit(1);
// });




const hre = require("hardhat");

async function main() {

    console.log("====================================");
    console.log("Deploying FlashUSDT token...");
    console.log("====================================");

    // Get deployer wallet
    const [deployer] = await hre.ethers.getSigners();

    console.log("Deploying from address:", deployer.address);

    // Get balance
    const balance = await hre.ethers.provider.getBalance(deployer.address);
    console.log("Deployer balance:", hre.ethers.formatEther(balance), "ETH/BNB");

    console.log("------------------------------------");

    // Get contract factory
    const FlashUSDT = await hre.ethers.getContractFactory("FlashUSDT");

    // Deploy contract (no constructor params)
    const token = await FlashUSDT.deploy();

    console.log("Transaction hash:", token.deploymentTransaction().hash);

    // Wait for deployment confirmation
    await token.waitForDeployment();

    // Get deployed address
    const address = await token.getAddress();

    console.log("------------------------------------");
    console.log("FlashUSDT deployed successfully!");
    console.log("Contract address:", address);
    console.log("------------------------------------");

}

main()
.then(() => process.exit(0))
.catch((error) => {
    console.error("Deployment failed:");
    console.error(error);
    process.exit(1);
});
