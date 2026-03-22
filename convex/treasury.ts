import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const get = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("treasury").first();
  },
});

export const upsert = mutation({
  args: {
    walletAddress: v.string(),
    usdcBalance: v.string(),
    usxBalance: v.string(),
    eusxBalance: v.string(),
    eusxPriceInUsx: v.string(),
    totalYieldEarned: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db.query("treasury").first();
    if (existing) {
      await ctx.db.patch(existing._id, { ...args, lastUpdated: Date.now() });
    } else {
      await ctx.db.insert("treasury", { ...args, lastUpdated: Date.now() });
    }
  },
});
