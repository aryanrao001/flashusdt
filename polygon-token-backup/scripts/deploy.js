const hre = require("hardhat");

async function main() {
  const INITIAL_SUPPLY = 1000; // 👈 tokens you want

  const Token = await hre.ethers.getContractFactory("Tether USDT");
  const token = await Token.deploy(INITIAL_SUPPLY);

  await token.waitForDeployment();

  console.log("TestStableToken deployed to:", await token.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
