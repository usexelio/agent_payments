import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-[#0A0A1A] text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <span className="text-xl font-bold tracking-tight text-[#2E2AFF]">AgentSettle</span>
        <span className="text-xs bg-[#2E2AFF]/20 text-[#7B78FF] border border-[#2E2AFF]/40 px-3 py-1 rounded-full">
          StableHacks 2026
        </span>
      </header>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center flex-1 px-6 py-24 text-center gap-6">
        <h1 className="text-5xl font-extrabold tracking-tight max-w-2xl leading-tight">
          Autonomous Agent Payments{" "}
          <span className="text-[#2E2AFF]">on Solana</span>
        </h1>
        <p className="text-lg text-white/60 max-w-xl">
          An LLC exposes services via API. AI agents discover, pay, and consume
          them autonomously using MPP. Every payment earns yield via Solstice
          YieldVault.
        </p>
        <div className="flex gap-4 mt-4">
          <Link
            href="/dashboard"
            className="bg-[#2E2AFF] hover:bg-[#2420DD] text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Open Dashboard
          </Link>
          <a
            href="/api/services"
            target="_blank"
            className="border border-white/20 hover:border-white/40 text-white/70 hover:text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Service Discovery API
          </a>
        </div>
      </section>

      {/* Flow Cards */}
      <section className="px-6 pb-24 max-w-4xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <div className="text-2xl mb-3">🔍</div>
            <h3 className="font-semibold text-lg mb-2">1. Discover</h3>
            <p className="text-white/50 text-sm">
              AI agents call{" "}
              <code className="text-[#7B78FF]">/api/services</code> to discover
              available LLC services, prices, and payment methods.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <div className="text-2xl mb-3">⚡</div>
            <h3 className="font-semibold text-lg mb-2">2. Pay via MPP</h3>
            <p className="text-white/50 text-sm">
              Agent receives a 402 challenge, pays using the Machine Payments
              Protocol (Tempo), and gets the service delivered with a receipt.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <div className="text-2xl mb-3">📈</div>
            <h3 className="font-semibold text-lg mb-2">3. Earn Yield</h3>
            <p className="text-white/50 text-sm">
              Payments are converted to USX and deposited into Solstice
              YieldVault, earning ~11.5% APY on idle treasury.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
