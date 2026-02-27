import fs from "fs/promises";
import { exec } from "child_process";
import util from "util";
import { db } from "../../server/db";
import { sql } from "drizzle-orm";

const execAsync = util.promisify(exec);

export async function readFileHandler(path: string) {
  try {
    const content = await fs.readFile(path, "utf-8");
    return { content: [{ type: "text", text: content }] };
  } catch (e: any) {
    return { content: [{ type: "text", text: `Error reading file: ${e.message}` }], isError: true };
  }
}

export async function inspectSchemaHandler() {
  try {
    const result = await db.execute(sql`
      SELECT table_name, column_name, data_type 
      FROM information_schema.columns 
      WHERE table_schema = 'public';
    `);
    return { content: [{ type: "text", text: JSON.stringify(result.rows, null, 2) }] };
  } catch (e: any) {
    return { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true };
  }
}

export async function runTestHandler() {
  try {
    const { stdout, stderr } = await execAsync("npm test");
    return { content: [{ type: "text", text: `STDOUT:\n${stdout}\nSTDERR:\n${stderr}` }] };
  } catch (e: any) {
    return { content: [{ type: "text", text: `Test failed:\n${e.stdout || ''}\n${e.stderr || ''}\nError: ${e.message}` }], isError: true };
  }
}

export async function analyzePerfHandler() {
  const mem = process.memoryUsage();
  const summary = `Memory Usage:
RSS: ${Math.round(mem.rss / 1024 / 1024)} MB
Heap Total: ${Math.round(mem.heapTotal / 1024 / 1024)} MB
Heap Used: ${Math.round(mem.heapUsed / 1024 / 1024)} MB
External: ${Math.round(mem.external / 1024 / 1024)} MB
`;
  return { content: [{ type: "text", text: summary }] };
}
