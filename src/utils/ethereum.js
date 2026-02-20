import { HDNodeWallet } from "ethers";

export function createEthereumAccount(mnemonic, index) {
  const path = `m/44'/60'/${index}'/0/0`;

  const wallet = HDNodeWallet.fromPhrase(mnemonic, undefined, path);

  return wallet;
}