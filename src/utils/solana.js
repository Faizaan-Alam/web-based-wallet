import { Keypair } from "@solana/web3.js";
import { derivePath } from "ed25519-hd-key";
import * as bip39 from "bip39";

export function createSolanaAccount(mnemonic, index) {
  const seed = bip39.mnemonicToSeedSync(mnemonic);

  const path = `m/44'/501'/${index}'/0'`;

  const derivedSeed = derivePath(path, seed.toString("hex")).key;

  return Keypair.fromSeed(derivedSeed);
}