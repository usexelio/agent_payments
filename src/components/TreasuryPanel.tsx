"use client";
import { useEffect, useState } from "react";
import { TreasuryState } from "@/types";

export function TreasuryPanel() {
  const [state, setState] = useState<TreasuryState | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTreasury() {
      try {
        const res = await fetch("/api/treasury/status");
        const data = await res.json();
        setState(data);
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    }
    fetchTreasury();
    const interval = setInterval(fetchTreasury, 15000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <div className="text-white/30 text-sm">Loading treasury...</div>;
  }

  if (!state) {
    return <div className="text-red-400 text-sm">Failed to load treasury state</div>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      <Stat label="USDC Balance" value={`$${parseFloat(state.usdcBalance).toFixed(2)}`} />
      <Stat label="USX Balance" value={`${parseFloat(state.usxBalance).toFixed(2)} USX`} />
      <Stat label="In YieldVault" value={`${parseFloat(state.eusxBalance).toFixed(4)} eUSX`} highlight />
      <Stat label="eUSX Price" value={`${parseFloat(state.eusxPriceInUsx).toFixed(6)} USX`} />
      <Stat label="Yield Earned" value={`${parseFloat(state.totalYieldEarned).toFixed(6)} USX`} highlight />
      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
        <p className="text-white/40 text-xs mb-1">Wallet</p>
        <p className="font-mono text-white/50 text-xs truncate">{state.walletAddress}</p>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
      <p className="text-white/40 text-xs mb-1">{label}</p>
      <p className={`font-semibold text-lg ${highlight ? "text-[#2E2AFF]" : "text-white"}`}>
        {value}
      </p>
    </div>
  );
}
