import React, { useState } from "react";
import { ethers } from "ethers";
import "./App.css";
import deployedContract from "./deployedContract.json";
import RevenueSplitABI from "./RevenueSplitABI.json";

function App() {
  // eslint-disable-next-line
  const [provider, setProvider] = useState(null);
  // eslint-disable-next-line
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [recipients, setRecipients] = useState("");
  const [shares, setShares] = useState("");
  const [amount, setAmount] = useState("");

  const [walletAddress, setWalletAddress] = useState("");

  // Connect MetaMask wallet
  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("MetaMask not detected");
      return;
    }

    try {
      await window.ethereum.request({ method: "eth_requestAccounts" });
      const tempProvider = new ethers.BrowserProvider(window.ethereum);
      const tempSigner = await tempProvider.getSigner();
      const address = await tempSigner.getAddress();

      setProvider(tempProvider);
      setSigner(tempSigner);
      setWalletAddress(address);

      // Load contract
      const tempContract = new ethers.Contract(
        deployedContract.address,
        RevenueSplitABI.abi,
        tempSigner
      );
      setContract(tempContract);

      alert(`Wallet connected: ${address}`);
      console.log("Wallet connected:", address);
    } catch (err) {
      console.error("Wallet connection error:", err);
      alert("Failed to connect wallet. Check console.");
    }
  };

  // Set recipients and shares
  const handleSetRecipients = async () => {
    if (!contract) return alert("Contract not loaded");
    const recArray = recipients.split(",").map((r) => r.trim());
    const shareArray = shares.split(",").map((s) => parseInt(s.trim()));
    try {
      const tx = await contract.setRecipients(recArray, shareArray);
      await tx.wait();
      alert("Recipients and shares set!");
    } catch (err) {
      console.error(err);
      alert("Transaction failed. Only owner can set recipients.");
    }
  };

  // Distribute 1 ETH
  const handleDistribute = async () => {
    if (!contract) return alert("Contract not loaded");
    try {
      if (!amount || isNaN(amount) || Number(amount) <= 0)
  return alert("Enter a valid amount");

const tx = await contract.distribute({
  value: ethers.parseEther(amount.toString()),
});

      await tx.wait();
      alert("Distribution completed!");
    } catch (err) {
      console.error(err);
      alert("Distribution failed.");
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <a
          href="https://risidio.com"
          target="_blank"
          rel="noopener noreferrer"
          className="brand-link"
        >
          <img src="/risidio-logo.png" alt="Risidio Logo" />
          Risidio
        </a>
        <button onClick={connectWallet}>
          {walletAddress ? walletAddress.slice(0, 6) + "..." : "Connect Wallet"}
        </button>
      </header>

      <main className="main-container">
        <h1>💰 RevenueSplit DApp</h1>
        <p className="contract-box">{deployedContract.address}</p>

        <input
          type="text"
          placeholder="Recipients: 0x..."
          value={recipients}
          onChange={(e) => setRecipients(e.target.value)}
        />
        <input
          type="text"
          placeholder="Shares: 50,50"
          value={shares}
          onChange={(e) => setShares(e.target.value)}
        />

        <div className="button-group">
          <button onClick={handleSetRecipients}>Set Recipients & Shares</button>
          <input
  type="number"
  placeholder="Amount in ETH"
  value={amount}
  onChange={(e) => setAmount(e.target.value)}
  style={{ marginRight: "10px" }}

/>

          <button onClick={handleDistribute}>{amount ? `Distribute ${amount} ETH` : "Distribute ETH"}
          </button>
        </div>
      </main>

      <footer>© {new Date().getFullYear()} Risidio | RevenueSplit DApp</footer>
    </div>
  );
}

export default App;
