import { Service } from "@/types";

const categoryColors: Record<string, string> = {
  compliance: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  legal: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  finance: "bg-green-500/20 text-green-300 border-green-500/30",
  compute: "bg-orange-500/20 text-orange-300 border-orange-500/30",
};

export function ServiceCard({ service }: { service: Service }) {
  const colorClass = categoryColors[service.category] ?? "bg-white/10 text-white/60 border-white/20";

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col gap-3 hover:border-white/20 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-white">{service.name}</h3>
        <span className={`text-xs border px-2 py-0.5 rounded-full shrink-0 ${colorClass}`}>
          {service.category}
        </span>
      </div>
      <p className="text-white/50 text-sm leading-relaxed">{service.description}</p>
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/10">
        <span className="font-mono text-[#2E2AFF] font-semibold">
          ${service.price} {service.currency}
        </span>
        <code className="text-white/30 text-xs">{service.endpoint}</code>
      </div>
    </div>
  );
}
