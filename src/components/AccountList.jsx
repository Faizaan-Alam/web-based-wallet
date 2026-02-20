import { useState } from "react";
import SolanaAccount from "./SolanaAccount";
import EthereumAccount from "./EthereumAccount";
import "../styles/accounts.css";

export default function AccountList({ mnemonic }) {
  const [count, setCount] = useState(1);

  return (
    <div className="account-container">
      <button
        className="add-account-btn"
        onClick={() => setCount(count + 1)}
      >
        Add Account
      </button>

      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="account-card">
          <SolanaAccount mnemonic={mnemonic} index={i} />
          <EthereumAccount mnemonic={mnemonic} index={i} />
        </div>
      ))}
    </div>
  );
}