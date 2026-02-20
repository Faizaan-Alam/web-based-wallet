import { useState } from "react";
import { ethers } from "ethers";

function App() {
  const [wallet, setWallet] = useState(null);
  const [showKey, setShowKey] = useState(false);

  const createWallet = () => {
    const newWallet = ethers.Wallet.createRandom();
    setWallet(newWallet);
  };

  return (
    <div className="app-container">
      <div className="wallet-card">
        <h1> My Web Wallet</h1>

        <button className="wallet-button" onClick={createWallet}>
          Create Wallet
        </button>

        {wallet && (
          <div className="wallet-info">
            <p><strong>Address:</strong><br /> {wallet.address}</p>

            <button
              className="wallet-button"
              style={{ marginTop: "10px" }}
              onClick={() => setShowKey(!showKey)}
            >
              {showKey ? "Hide Private Key" : "Show Private Key"}
            </button>

            {showKey && (
              <p style={{ marginTop: "10px" }}>
                <strong>Private Key:</strong><br />
                {wallet.privateKey}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;