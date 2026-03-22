import { PublicKey } from "@solana/web3.js";

// Solstice Addresses
export const USX_TOKEN_MINT = new PublicKey("6FrrzDk5mQARGc1TDYoyVnSyRdds1t4PbtohCD6p3tgG");
export const USX_PROGRAM_ID = new PublicKey("USXyiSTsPEWz55pSK7sZoUL79ntoVGQbaTDT57tH6bxe");
export const EUSX_TOKEN_MINT = new PublicKey("3ThdFZQKM6kRyVGLG48kaPg5TRMhYMKY1iCRa9xop1WC");
export const YIELDVAULT_PROGRAM_ID = new PublicKey("eUSXyKoZ6aGejYVbnp3wtWQ1E8zuokLAJPecPxxtgG3");

// USDC devnet mint
export const USDC_MINT_DEVNET = new PublicKey("4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU");

// MPP Tempo currency address for pathUSD
export const MPP_TEMPO_PATHUSD = "0x20c0000000000000000000000000000000000000";

// Network config
export const SOLANA_NETWORK = process.env.SOLANA_NETWORK || "devnet";
export const SOLANA_RPC_URL = process.env.SOLANA_RPC_URL || "https://api.devnet.solana.com";
