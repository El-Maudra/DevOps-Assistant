import { db } from "./db";
import { mcpRuns, type InsertMcpRun, type McpRun } from "@shared/schema";

export interface IStorage {
  getMcpRuns(): Promise<McpRun[]>;
  createMcpRun(run: InsertMcpRun): Promise<McpRun>;
}

export class DatabaseStorage implements IStorage {
  async getMcpRuns(): Promise<McpRun[]> {
    return await db.select().from(mcpRuns);
  }

  async createMcpRun(run: InsertMcpRun): Promise<McpRun> {
    const [newRun] = await db.insert(mcpRuns).values(run).returning();
    return newRun;
  }
}

export const storage = new DatabaseStorage();
