import { useState } from "react";
import { generateMnemonic } from "../utils/hd";
import "../styles/wallet.css";

export default function WalletSetup({ onCreate }) {
  const [mnemonic, setMnemonic] = useState("");

  function handleGenerate() {
    const m = generateMnemonic();
    setMnemonic(m);
    onCreate(m);
  }

  return (
    <div>
      <h3 className="wallet-title">Create New Wallet</h3>

      <button className="primary-btn" onClick={handleGenerate}>
        Generate Seed Phrase
      </button>

      {mnemonic && (
        <div className="mnemonic-box">
          {mnemonic}
        </div>
      )}
    </div>
  );
}   