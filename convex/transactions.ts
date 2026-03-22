import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("transactions")
      .withIndex("by_createdAt")
      .order("desc")
      .take(50);
  },
});

export const create = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("transactions", {
      ...args,
      createdAt: Date.now(),
    });
  },
});

export const updateTreasuryAction = mutation({
  args: {
    transactionId: v.string(),
    treasuryAction: v.union(
      v.literal("pending_conversion"),
      v.literal("converted_to_usx"),
      v.literal("deposited_to_vault"),
      v.literal("failed")
    ),
  },
  handler: async (ctx, args) => {
    const tx = await ctx.db
      .query("transactions")
      .filter((q) => q.eq(q.field("transactionId"), args.transactionId))
      .first();
    if (tx) {
      await ctx.db.patch(tx._id, { treasuryAction: args.treasuryAction });
    }
  },
});
