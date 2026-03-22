import "server-only";
import { Mppx, tempo } from "mppx/nextjs";
import type { Address } from "viem";

// NOTE: MPP_RECIPIENT_ADDRESS must be an EVM address (0x...), not a Solana address.
// Tempo is an EVM-based payment protocol. Use a separate env var for your EVM wallet.
const MPP_TEMPO_CURRENCY = "0x20c0000000000000000000000000000000000000" as const;

export const mppx = Mppx.create({
  methods: [
    tempo({
      currency: MPP_TEMPO_CURRENCY,
      recipient: process.env.MPP_RECIPIENT_ADDRESS as Address,
    }),
  ],
});
