"use node";
import {
  getAssociatedTokenAddress,
  getOrCreateAssociatedTokenAccount,
  getAccount,
  TokenAccountNotFoundError,
} from "@solana/spl-token";
import { PublicKey } from "@solana/web3.js";
import { getConnection } from "./connection";
import { getWallet } from "./wallet";

export async function getTokenBalance(
  mint: PublicKey,
  owner?: PublicKey
): Promise<string> {
  const connection = getConnection();
  const wallet = getWallet();
  const ownerKey = owner || wallet.publicKey;

  try {
    const ata = await getAssociatedTokenAddress(mint, ownerKey);
    const account = await getAccount(connection, ata);
    // USX and USDC use 6 decimals
    return (Number(account.amount) / 1e6).toString();
  } catch (e) {
    if (e instanceof TokenAccountNotFoundError) {
      return "0";
    }
    throw e;
  }
}

export async function ensureTokenAccount(mint: PublicKey): Promise<PublicKey> {
  const connection = getConnection();
  const wallet = getWallet();
  const account = await getOrCreateAssociatedTokenAccount(
    connection,
    wallet,
    mint,
    wallet.publicKey
  );
  return account.address;
}
