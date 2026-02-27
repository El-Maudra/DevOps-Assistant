# CLI Dev Assistant

A powerful, web-based development assistant that leverages the Model Context Protocol (MCP) to provide advanced project analysis and automation tools.

## 🚀 Features

- **📂 File Reader**: Quickly scan and analyze project source files with syntax highlighting.
- **🗄️ DB Inspector**: Direct access to your PostgreSQL schema, listing tables, columns, and data types.
- **🧪 Test Runner**: Execute your project's test suites (`npm test`) directly from the dashboard and view real-time output.
- **📊 Performance Analyzer**: Monitor system memory usage and execution metrics to identify bottlenecks.
- **history**: Persistent history of all tool executions stored in PostgreSQL.

## 🛠️ Architecture

The project is built with a modern full-stack TypeScript architecture:

- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, and Shadcn UI.
- **Backend**: Node.js Express server.
- **Database**: PostgreSQL with Drizzle ORM.
- **MCP**: Built using the `@modelcontextprotocol/sdk` for standardized tool definitions.

### Project Structure

```text
├── client/              # React frontend application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── hooks/       # Custom React hooks (API integration)
│   │   └── pages/       # Dashboard and History views
├── server/              # Express backend
│   ├── db.ts            # Database connection (Drizzle)
│   ├── routes.ts        # API endpoints
│   └── storage.ts       # Data access layer
├── shared/              # Shared types and schemas
│   ├── schema.ts        # Drizzle table definitions
│   └── routes.ts        # Zod-validated API contract
└── src/                 # MCP Server Core
    ├── handlers/        # Tool logic implementations
    └── server.ts        # MCP Server entry point (Stdio/JSON-RPC)
```

## 🚥 Getting Started

### 1. Installation
```bash
npm install
```

### 2. Database Setup
Ensure you have a `DATABASE_URL` environment variable set.
```bash
npm run db:push
```

### 3. Development
```bash
npm run dev
```

## 📖 Developer Documentation

### Adding a New Tool

1.  **Define Tool Logic**: Add a new handler function in `src/handlers/index.ts`.
2.  **Register in MCP Server**: Add the tool definition and handler mapping in `src/server.ts`.
3.  **Update API Contract**: Add the new tool type to the Zod schema in `shared/routes.ts`.
4.  **Backend Integration**: Update the switch statement in `server/routes.ts` to call your new handler.
5.  **Frontend Update**: The dashboard in `client/src/pages/dashboard.tsx` will automatically support the new tool once added to the `TOOLS` constant.

### API Protocol

The frontend communicates with the backend via a specialized execution endpoint:
- **Endpoint**: `POST /api/tools/execute`
- **Payload**:
  ```json
  {
    "tool": "tool_name",
    "args": { "param1": "value" }
  }
  ```

### Running as a standalone MCP Server
This project can also function as a standard MCP Stdio server for use with IDEs or other MCP clients:
```bash
npx tsx src/server.ts
```
