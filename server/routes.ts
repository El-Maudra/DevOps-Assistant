import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { readFileHandler, inspectSchemaHandler, runTestHandler, analyzePerfHandler } from "../src/handlers";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.tools.execute.path, async (req, res) => {
    try {
      const input = api.tools.execute.input.parse(req.body);
      const { tool, args } = input;
      
      let toolResult;
      switch (tool) {
        case "read_file": 
          toolResult = await readFileHandler(String(args?.path)); 
          break;
        case "inspect_schema": 
          toolResult = await inspectSchemaHandler(); 
          break;
        case "run_test": 
          toolResult = await runTestHandler(); 
          break;
        case "analyze_perf": 
          toolResult = await analyzePerfHandler(); 
          break;
        default:
          return res.status(400).json({ message: "Unknown tool", field: "tool" });
      }

      const textOutput = toolResult.content?.[0]?.text || "No output";
      
      const runRecord = await storage.createMcpRun({
        tool,
        args: args || {},
        result: textOutput
      });

      res.status(200).json({
        result: textOutput,
        runId: runRecord.id
      });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: String(err) });
    }
  });

  app.get(api.tools.history.path, async (req, res) => {
    const runs = await storage.getMcpRuns();
    res.json(runs);
  });

  return httpServer;
}
