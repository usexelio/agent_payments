import { NextResponse } from "next/server";
import { getTokenBalance } from "@server/solana/tokens";
import { getWallet } from "@server/solana/wallet";
import { USX_TOKEN_MINT, USDC_MINT_DEVNET } from "@/lib/constants";

export async function GET() {
  try {
    const wallet = getWallet();
    const walletAddress = wallet.publicKey.toBase58();

    const [usdcBalance, usxBalance] = await Promise.all([
      getTokenBalance(USDC_MINT_DEVNET).catch(() => "0"),
      getTokenBalance(USX_TOKEN_MINT).catch(() => "0"),
    ]);

    return NextResponse.json({
      walletAddress,
      usdcBalance,
      usxBalance,
      eusxBalance: "0",         // populated once anchor is implemented
      eusxPriceInUsx: "1.000000",
      totalYieldEarned: "0",
    });
  } catch (error) {
    console.error("Treasury status error:", error);
    return NextResponse.json(
      { error: "Failed to fetch treasury state" },
      { status: 500 }
    );
  }
}
