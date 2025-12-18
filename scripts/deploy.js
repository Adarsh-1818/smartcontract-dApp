const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const RevenueSplit = await hre.ethers.getContractFactory("RevenueSplit");
  const revenueSplit = await RevenueSplit.deploy();
  await revenueSplit.deployed();

  console.log("RevenueSplit deployed to:", revenueSplit.address);

  // Save deployed contract
  const data = { address: revenueSplit.address };
  fs.writeFileSync(
    path.join(__dirname, "../frontend/src/deployedContract.json"),
    JSON.stringify(data, null, 2)
  );
  console.log("Contract address saved to frontend/src/deployedContract.json");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});


