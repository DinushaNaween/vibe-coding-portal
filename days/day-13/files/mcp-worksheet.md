# Day 13 MCP Worksheet

Complete these 3 short exercises during Part 2B of class.

---

## Part 1: Match the Transport (Stdio vs. Streamable HTTP)

For each MCP server below, write whether it uses **Stdio** (`command` + `args`) or **Streamable HTTP** (`url`), and why:

1. **Local Chrome DevTools Inspector** (`npx -y chrome-devtools-mcp@latest` running on your laptop)
   - Transport: _______________
   - Why: _______________

2. **Cloud Team Knowledge Base** (`https://docs.mycompany.com/mcp`)
   - Transport: _______________
   - Why: _______________

3. **Local SQLite File Reader** (`sqlite-mcp-server ./expenses.db`)
   - Transport: _______________
   - Why: _______________

---

## Part 2: Spot the 3 Bugs in This Broken `mcp_config.json`

Read this broken config carefully—there are **3 mistakes** that prevent Antigravity from loading it. List all 3 below:

```json
{
  "servers": {
    "my-chrome": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest"],
    },
    "legacy-docs": {
      "url": "https://docs.example.com/sse"
    }
  }
}
```

1. Bug #1 (Top-level key name): _______________
2. Bug #2 (JSON syntax): _______________
3. Bug #3 (Transport URL): _______________

---

## Part 3: Your Real-World "USB-C" Wish List

List **2 tools or data sources** from your job or side-business you wish Antigravity could plug into safely via MCP, and what task it would automate:

1. **Tool / Service #1:** _______________  
   **What I'd ask Antigravity to do with it:** _______________

2. **Tool / Service #2:** _______________  
   **What I'd ask Antigravity to do with it:** _______________

---

## Answer Key (Check After You Finish!)

<details>
<summary>Click or scroll to verify Part 1 & Part 2</summary>

- **Part 1:**
  1. `chrome-devtools`: **Stdio** (runs locally on your machine via `npx`).
  2. Cloud Knowledge Base: **Streamable HTTP** (remote HTTPS service at `/mcp`).
  3. Local SQLite Reader: **Stdio** (runs locally to read `./expenses.db`).
- **Part 2:**
  1. Top-level key must be `"mcpServers"`, not `"servers"`.
  2. Trailing comma after `"args": [...]` is invalid JSON.
  3. `"https://docs.example.com/sse"` uses legacy HTTP+SSE instead of Streamable HTTP (e.g., `/mcp`).

</details>
