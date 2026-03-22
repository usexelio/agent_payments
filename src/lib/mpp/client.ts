import { Mppx, tempo } from "mppx/client";
import { privateKeyToAccount } from "viem/accounts";

export function createDemoAgentClient(privateKey: string) {
  const account = privateKeyToAccount(privateKey as `0x${string}`);

  return Mppx.create({
    polyfill: false,
    methods: [
      tempo.charge({
        account,
        autoSwap: true,
      }),
    ],
  });
}
