"use client";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { ServiceCard } from "@/components/ServiceCard";
import { TransactionTable } from "@/components/TransactionTable";
import { TreasuryPanel } from "@/components/TreasuryPanel";
import { DemoAgent } from "@/components/DemoAgent";
import Link from "next/link";
import { Service, Transaction } from "@/types";

export default function Dashboard() {
  const rawServices = useQuery(api.services.list);
  const rawTransactions = useQuery(api.transactions.list);

  const services: Service[] = (rawServices ?? []).map((s: { serviceId: string; name: string; description: string; price: string; currency: string; endpoint: string; category: string; isActive: boolean }) => ({
    id: s.serviceId,
    name: s.name,
    description: s.description,
    price: s.price,
    currency: s.currency,
    endpoint: s.endpoint,
    category: s.category,
    isActive: s.isActive,
  }));

  const transactions: Transaction[] = (rawTransactions ?? []).map((t: { transactionId: string; serviceId: string; amount: string; currency: string; payerAddress: string; recipientAddress: string; mppReceipt?: string; status: "pending" | "completed" | "failed"; treasuryAction?: "pending_conversion" | "converted_to_usx" | "deposited_to_vault" | "failed"; createdAt: number }) => ({
    transactionId: t.transactionId,
    serviceId: t.serviceId,
    amount: t.amount,
    currency: t.currency,
    payerAddress: t.payerAddress,
    recipientAddress: t.recipientAddress,
    mppReceipt: t.mppReceipt,
    status: t.status,
    treasuryAction: t.treasuryAction,
    createdAt: t.createdAt,
  }));

  return (
    <div className="min-h-screen bg-[#0A0A1A] text-white">
      {/* Nav */}
      <header className="border-b border-white/10 px-6 py-4 flex items-center gap-6">
        <Link href="/" className="text-xl font-bold text-[#2E2AFF]">AgentSettle</Link>
        <nav className="flex gap-4 text-sm text-white/50">
          <Link href="/dashboard" className="text-white">Dashboard</Link>
          <Link href="/dashboard/services" className="hover:text-white transition-colors">Services</Link>
          <Link href="/dashboard/transactions" className="hover:text-white transition-colors">Transactions</Link>
          <Link href="/dashboard/treasury" className="hover:text-white transition-colors">Treasury</Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-10">
        {/* Treasury Overview */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-white/80">Treasury</h2>
          <TreasuryPanel />
        </section>

        {/* Demo Agent */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-white/80">Agent Simulator</h2>
          <DemoAgent />
        </section>

        {/* Services */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-white/80">
            LLC Services ({services.length})
          </h2>
          {services.length === 0 ? (
            <p className="text-white/30 text-sm">
              No services yet. Run{" "}
              <code className="text-[#7B78FF]">npx tsx scripts/seed-services.ts</code> to seed.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          )}
        </section>

        {/* Transactions */}
        <section>
          <h2 className="text-lg font-semibold mb-4 text-white/80">
            Recent Transactions ({transactions.length})
          </h2>
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <TransactionTable transactions={transactions} />
          </div>
        </section>
      </main>
    </div>
  );
}
