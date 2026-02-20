import { createEthereumAccount } from "../utils/ethereum";
import "../styles/accounts.css";

export default function EthereumAccount({ mnemonic, index }) {
  const wallet = createEthereumAccount(mnemonic, index);

  return (
    <div>
      <div className="account-title">
        Ethereum Account #{index}
      </div>
      <div className="address">
        {wallet.address}
      </div>
    </div>
  );
}