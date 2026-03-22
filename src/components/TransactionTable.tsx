import { Transaction } from "@/types";

const statusColors = {
  pending: "text-yellow-400",
  completed: "text-green-400",
  failed: "text-red-400",
};

const treasuryActionLabels = {
  pending_conversion: "Converting...",
  converted_to_usx: "Converted to USX",
  deposited_to_vault: "In YieldVault ✓",
  failed: "Failed",
};

export function TransactionTable({ transactions }: { transactions: Transaction[] }) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12 text-white/30">No transactions yet</div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/10 text-white/40 text-left">
            <th className="pb-3 pr-4 font-medium">Service</th>
            <th className="pb-3 pr-4 font-medium">Amount</th>
            <th className="pb-3 pr-4 font-medium">Status</th>
            <th className="pb-3 pr-4 font-medium">Treasury</th>
            <th className="pb-3 font-medium">Time</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.transactionId} className="border-b border-white/5 hover:bg-white/5">
              <td className="py-3 pr-4 font-mono text-white/70">{tx.serviceId}</td>
              <td className="py-3 pr-4 font-mono text-[#2E2AFF]">
                ${tx.amount} {tx.currency}
              </td>
              <td className={`py-3 pr-4 ${statusColors[tx.status]}`}>{tx.status}</td>
              <td className="py-3 pr-4 text-white/40">
                {tx.treasuryAction ? treasuryActionLabels[tx.treasuryAction] : "—"}
              </td>
              <td className="py-3 text-white/30 text-xs">
                {new Date(tx.createdAt).toLocaleTimeString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
