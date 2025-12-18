const { ethers } = require("hardhat");

async function main() {
  // 1. Get accounts
  const [deployer, ...allAccounts] = await ethers.getSigners();
  const recipients = allAccounts.slice(0, 5); // first 5 as recipients
  const shares = [20, 20, 20, 20, 20]; // total 100%

  console.log("Deployer:", deployer.address);
  console.log("Recipients:");
  recipients.forEach((r, i) => console.log(`  ${i}: ${r.address}`));

  // 2. Deploy contract
  const RevenueSplit = await ethers.getContractFactory("RevenueSplit");
  const revenueSplit = await RevenueSplit.deploy();
  await revenueSplit.deployed();
  console.log("\nRevenueSplit deployed at:", revenueSplit.address);

  // 3. Set recipients and shares
  const txSet = await revenueSplit.setRecipients(
    recipients.map(acc => acc.address),
    shares
  );
  await txSet.wait();
  console.log("Recipients and shares set!");

  // 4. Print initial balances
  console.log("\n--- Initial Recipient Balances ---");
  for (let i = 0; i < recipients.length; i++) {
    const balance = await ethers.provider.getBalance(recipients[i].address);
    console.log(`Recipient ${i}:`, ethers.utils.formatEther(balance), "ETH");
  }

  // 5. Fund and distribute
  const txDistribute = await revenueSplit.distribute({
    value: ethers.utils.parseEther("5")
  });
  await txDistribute.wait();
  console.log("\nDistribution executed!");

  // 6. Print final balances
  console.log("\n--- Final Recipient Balances ---");
  for (let i = 0; i < recipients.length; i++) {
    const balance = await ethers.provider.getBalance(recipients[i].address);
    console.log(`Recipient ${i}:`, ethers.utils.formatEther(balance), "ETH");
  }

  // 7. Contract remaining balance
  const contractBalance = await ethers.provider.getBalance(revenueSplit.address);
  console.log("\nContract remaining balance:", ethers.utils.formatEther(contractBalance), "ETH");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
