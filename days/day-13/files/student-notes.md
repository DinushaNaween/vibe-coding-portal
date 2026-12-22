# Day 13 Student Notes: MCP Servers (`mcp_config.json`)

**Today's Goal:** Connect Google Antigravity to external tools—starting with a live Chrome browser—using the **Model Context Protocol (MCP)**.

---

## 1. The Big Idea: "USB-C for AI"

Up through Day 12, Antigravity worked mostly inside your project folder:
- **Rules (`GEMINI.md`)** = Your permanent house rules.
- **Skills (`SKILL.md`)** = Your on-demand step-by-step SOP checklists.
- **Hooks (`hooks.json`)** = Your automatic security gates & audit logs.

What if you want Antigravity to **look inside a real Google Chrome tab**, read live console errors, click a form button, or fetch notes from a service—without you copying and pasting screenshots all evening?

That's **MCP (Model Context Protocol)**: think of it as **USB-C for AI**.  
Just like one USB-C cable lets your laptop connect to monitors, drives, and cameras from different brands, MCP gives Antigravity one universal plug to connect to external tools and data sources.

---

## 2. Where MCP Configs Live in Antigravity

MCP servers are configured in a JSON file named **`mcp_config.json`**:
1. **Global Config (All Your Projects):**  
   `~/.gemini/config/mcp_config.json`
2. **Plugin Config (Bundled Inside a Plugin):**  
   `plugins/<plugin-name>/mcp_config.json` (active whenever that plugin is enabled)

### How to Inspect Active MCP Servers in the UI
In Google Antigravity, open:  
**Additional Options (...) > MCP Servers**  
You can see every connected server, whether it's healthy, and the exact tools it gives Antigravity!

---

## 3. Exact `mcp_config.json` Schema & Two Transports

Every `mcp_config.json` starts with a top-level `"mcpServers"` object:

```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest"]
    },
    "remote-company-docs": {
      "url": "https://mcp.example.com/mcp"
    }
  }
}
```

### Transport 1: **Stdio** (Local Tool on Your Computer)
Antigravity launches a small program on your machine and talks to it directly.
- **`command`** *(required)*: Program to run (for example, `npx`, `python3`, or a local binary).
- **`args`** *(optional list)*: Arguments passed to that program.
- **`env`** *(optional object)*: Extra settings/environment variables if the tool needs them.

### Transport 2: **Streamable HTTP** (Remote Cloud Service)
Antigravity connects over HTTPS to a remote MCP endpoint.
- **`url`** *(required)*: The HTTPS URL ending in the Streamable HTTP endpoint (typically `/mcp`).
- **Important:** Antigravity supports **Streamable HTTP**, **not** the older legacy HTTP+SSE (`/sse`) transport.

---

## 4. Phase 2 Summary: Your Complete Antigravity Toolkit

| Feature | File | Plain-English Job | Analogy |
| :--- | :--- | :--- | :--- |
| **Rules** | `GEMINI.md` / `AGENTS.md` / `.agents/rules/*.md` | Always-on standards for a folder & subfolders | Employee Onboarding Handbook |
| **Skills** | `.agents/skills/<name>/SKILL.md` | Reusable checklists loaded only when needed | Specialist SOP Binder on a Shelf |
| **Hooks** | `.agents/hooks.json` | Deterministic code gates (`PreToolUse`, `PostToolUse`, etc.) | Airport X-Ray Gate & Logbook |
| **MCP Servers** | `~/.gemini/config/mcp_config.json` | External tools & live data connections | USB-C Ports for AI |

---

## 5. Copy-Paste Prompts for Today

### Check What Browser / MCP Tools Are Connected
```text
List the MCP servers and browser inspection tools you currently have access to, without changing any files.
```

### Inspect & Fix a Live Local Page (`http://localhost:8000`)
```text
Use Chrome DevTools MCP to open http://localhost:8000, resize to 375x812 mobile width, and check Console messages for any errors.
Summarize what you find in plain English, fix any bugs or mobile overflow issues, then reload the page and verify zero console errors remain.
```

---

## 6. Important Take-Home Reminder (Required for Day 14!)

Before next week's class (**Day 14: Adding Memory with Databases**), sign up for a **free Supabase account** at **[https://supabase.com](https://supabase.com)** (you can click **Continue with GitHub**!) and confirm your email address. Doing this 5-minute step at home ensures we jump straight into building real cloud-backed apps next week!
