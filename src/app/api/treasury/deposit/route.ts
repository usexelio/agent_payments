import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { amount } = await request.json();

    if (!amount || isNaN(parseFloat(amount))) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    // Treasury deposit via YieldVault — anchor integration TODO
    return NextResponse.json({
      success: true,
      message: "Anchor YieldVault integration pending",
      amount,
    });
  } catch (error) {
    console.error("Deposit error:", error);
    return NextResponse.json({ error: "Deposit failed" }, { status: 500 });
  }
}
