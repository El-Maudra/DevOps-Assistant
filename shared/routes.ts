import { z } from 'zod';
import { mcpRuns } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  tools: {
    execute: {
      method: 'POST' as const,
      path: '/api/tools/execute' as const,
      input: z.object({
        tool: z.string(),
        args: z.record(z.any()).optional(),
      }),
      responses: {
        200: z.object({
          result: z.string(),
          runId: z.number().optional(),
        }),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
    history: {
      method: 'GET' as const,
      path: '/api/tools/history' as const,
      responses: {
        200: z.array(z.custom<typeof mcpRuns.$inferSelect>()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
