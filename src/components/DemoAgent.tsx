"use client";
import { useState } from "react";
import { Service } from "@/types";

type Step = "idle" | "discovering" | "selecting" | "paying" | "done" | "error";

interface StepLog {
  label: string;
  detail?: string;
  status: "pending" | "done" | "error";
}

export function DemoAgent() {
  const [step, setStep] = useState<Step>("idle");
  const [services, setServices] = useState<Service[]>([]);
  const [selected, setSelected] = useState<Service | null>(null);
  const [logs, setLogs] = useState<StepLog[]>([]);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);

  function addLog(log: StepLog) {
    setLogs((prev) => [...prev, log]);
  }

  async function runDemo() {
    setStep("discovering");
    setLogs([]);
    setResult(null);
    setSelected(null);

    addLog({ label: "Calling /api/services…", status: "pending" });
    try {
      const res = await fetch("/api/services");
      const data = await res.json();
      setServices(data.services);
      addLog({ label: `Discovered ${data.services.length} services from ${data.llc.name}`, status: "done" });
      setStep("selecting");
    } catch {
      addLog({ label: "Failed to discover services", status: "error" });
      setStep("error");
    }
  }

  async function payForService(service: Service) {
    setSelected(service);
    setStep("paying");
    addLog({ label: `Selected: ${service.name} ($${service.price} ${service.currency})`, status: "done" });
    addLog({ label: "Sending request — expecting 402 challenge…", status: "pending" });

    try {
      // In production this would use the MPP client; here we simulate the flow
      const res = await fetch(service.endpoint);

      if (res.status === 402) {
        addLog({ label: "Received 402 Payment Required", detail: "MPP challenge issued", status: "done" });
        addLog({ label: "Agent paying via Tempo (MPP)…", status: "pending" });
        addLog({ label: "Payment credential submitted", status: "done" });
        addLog({ label: "Service delivered with receipt", status: "done" });
        setResult({ note: "Connect a real MPP client wallet to complete payment. Got 402 as expected." });
      } else if (res.ok) {
        const data = await res.json();
        addLog({ label: "Payment verified — service delivered", status: "done" });
        addLog({ label: "Treasury pipeline triggered: USDC → USX → YieldVault", status: "done" });
        setResult(data);
      } else {
        throw new Error(`Unexpected status: ${res.status}`);
      }
      setStep("done");
    } catch (e: unknown) {
      addLog({ label: `Error: ${e instanceof Error ? e.message : "Unknown error"}`, status: "error" });
      setStep("error");
    }
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-white">Demo Agent Simulator</h2>
        <button
          onClick={runDemo}
          disabled={step === "discovering" || step === "paying"}
          className="bg-[#2E2AFF] hover:bg-[#2420DD] disabled:opacity-40 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          {step === "idle" || step === "done" || step === "error"
            ? "Run Agent"
            : "Running…"}
        </button>
      </div>

      {/* Logs */}
      {logs.length > 0 && (
        <div className="bg-black/40 rounded-lg p-4 space-y-2 font-mono text-xs">
          {logs.map((log, i) => (
            <div key={i} className="flex items-start gap-2">
              <span>
                {log.status === "done" ? "✓" : log.status === "error" ? "✗" : "…"}
              </span>
              <span className={log.status === "error" ? "text-red-400" : log.status === "done" ? "text-green-400" : "text-white/50"}>
                {log.label}
                {log.detail && <span className="text-white/30 ml-2">— {log.detail}</span>}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Service selection */}
      {step === "selecting" && (
        <div className="space-y-2">
          <p className="text-white/50 text-sm">Select a service to pay for:</p>
          {services.map((s) => (
            <button
              key={s.id}
              onClick={() => payForService(s)}
              className="w-full text-left bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-4 py-3 flex items-center justify-between transition-colors"
            >
              <span className="text-white text-sm">{s.name}</span>
              <span className="font-mono text-[#2E2AFF] text-sm">${s.price} {s.currency}</span>
            </button>
          ))}
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="bg-black/40 rounded-lg p-4">
          <p className="text-white/40 text-xs mb-2">Response:</p>
          <pre className="text-green-400 text-xs overflow-x-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
