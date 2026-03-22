import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  services: defineTable({
    serviceId: v.string(),
    name: v.string(),
    description: v.string(),
    price: v.string(),
    currency: v.string(),
    endpoint: v.string(),
    isActive: v.boolean(),
    category: v.string(),
  })
    .index("by_serviceId", ["serviceId"])
    .index("by_isActive", ["isActive"]),

  transactions: defineTable({
    transactionId: v.string(),
    serviceId: v.string(),
    amount: v.string(),
    currency: v.string(),
    payerAddress: v.string(),
    recipientAddress: v.string(),
    mppReceipt: v.optional(v.string()),
    status: v.union(
      v.literal("pending"),
      v.literal("completed"),
      v.literal("failed")
    ),
    treasuryAction: v.optional(
      v.union(
        v.literal("pending_conversion"),
        v.literal("converted_to_usx"),
        v.literal("deposited_to_vault"),
        v.literal("failed")
      )
    ),
    createdAt: v.number(),
  })
    .index("by_serviceId", ["serviceId"])
    .index("by_status", ["status"])
    .index("by_createdAt", ["createdAt"]),

  treasury: defineTable({
    walletAddress: v.string(),
    usdcBalance: v.string(),
    usxBalance: v.string(),
    eusxBalance: v.string(),
    eusxPriceInUsx: v.string(),
    totalYieldEarned: v.string(),
    lastUpdated: v.number(),
  }),
});
