import { createSolanaAccount } from "../utils/solana";
import "../styles/accounts.css";

export default function SolanaAccount({ mnemonic, index }) {
  const account = createSolanaAccount(mnemonic, index);

  return (
    <div>
      <div className="account-title">
        Solana Account #{index}
      </div>
      <div className="address">
        {account.publicKey.toBase58()}
      </div>
    </div>
  );
}