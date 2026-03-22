"use node";
import { Keypair } from "@solana/web3.js";
import bs58 from "bs58";

let wallet: Keypair | null = null;

export function getWallet(): Keypair {
  if (!wallet) {
    const privateKey = process.env.SOLANA_PRIVATE_KEY;
    if (!privateKey) {
      throw new Error("SOLANA_PRIVATE_KEY environment variable is not set");
    }
    wallet = Keypair.fromSecretKey(bs58.decode(privateKey));
  }
  return wallet;
}

export function getWalletAddress(): string {
  return getWallet().publicKey.toBase58();
}
