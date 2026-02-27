import { pgTable, serial, text, json, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const mcpRuns = pgTable("mcp_runs", {
  id: serial("id").primaryKey(),
  tool: text("tool").notNull(),
  args: json("args").$type<Record<string, any>>(),
  result: text("result"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMcpRunSchema = createInsertSchema(mcpRuns).omit({
  id: true,
  createdAt: true,
});

export type McpRun = typeof mcpRuns.$inferSelect;
export type InsertMcpRun = z.infer<typeof insertMcpRunSchema>;
