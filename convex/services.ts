import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("services")
      .withIndex("by_isActive", (q) => q.eq("isActive", true))
      .collect();
  },
});

export const getByServiceId = query({
  args: { serviceId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("services")
      .withIndex("by_serviceId", (q) => q.eq("serviceId", args.serviceId))
      .first();
  },
});

export const create = mutation({
  args: {
    serviceId: v.string(),
    name: v.string(),
    description: v.string(),
    price: v.string(),
    currency: v.string(),
    endpoint: v.string(),
    category: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("services", {
      ...args,
      isActive: true,
    });
  },
});

export const setActive = mutation({
  args: { serviceId: v.string(), isActive: v.boolean() },
  handler: async (ctx, args) => {
    const service = await ctx.db
      .query("services")
      .withIndex("by_serviceId", (q) => q.eq("serviceId", args.serviceId))
      .first();
    if (service) {
      await ctx.db.patch(service._id, { isActive: args.isActive });
    }
  },
});
