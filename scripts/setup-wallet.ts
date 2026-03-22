import { Keypair, Connection, LAMPORTS_PER_SOL } from "@solana/web3.js";
import bs58 from "bs58";

async function setup() {
  const keypair = Keypair.generate();
  const address = keypair.publicKey.toBase58();
  const privateKey = bs58.encode(keypair.secretKey);

  console.log("Generated Solana wallet:");
  console.log(`  Address:     ${address}`);
  console.log(`  Private key: ${privateKey}`);
  console.log("\nAdd to .env.local:");
  console.log(`  SOLANA_PRIVATE_KEY=${privateKey}`);
  console.log(`  MPP_RECIPIENT_ADDRESS=${address}`);

  // Airdrop devnet SOL
  const connection = new Connection("https://api.devnet.solana.com", "confirmed");
  console.log("\nRequesting devnet airdrop...");
  try {
    const sig = await connection.requestAirdrop(keypair.publicKey, 2 * LAMPORTS_PER_SOL);
    await connection.confirmTransaction(sig);
    console.log("Airdrop successful! Wallet funded with 2 SOL.");
  } catch {
    console.log("Airdrop failed (rate limited). Fund manually via https://faucet.solana.com");
  }
}

setup().catch(console.error);
