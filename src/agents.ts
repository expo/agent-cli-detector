import type { AgentDefinition } from "./types.js";

export const defaultAgents = [
  {
    id: "codex",
    name: "Codex",
    env: [
      { name: "CODEX_CI", value: "1" },
      { name: "CODEX_SHELL", value: "1" },
      { name: "CODEX_THREAD_ID" }
    ],
    sessionEnv: ["CODEX_THREAD_ID"]
  },
  {
    id: "grok-bot",
    name: "Grok Bot",
    env: [
      { name: "SAND_BOX_BOOT_ID" },
      { name: "SAND_BOX_STORE_ID" }
    ],
    sessionEnv: ["CURSOR_CONVERSATION_ID"]
  },
  {
    id: "cursor",
    name: "Cursor",
    env: [
      { name: "CURSOR_AGENT", value: "1" },
      { name: "CURSOR_CONVERSATION_ID" }
    ],
    sessionEnv: ["CURSOR_CONVERSATION_ID"]
  },
  {
    id: "claude-cowork",
    name: "Claude Cowork",
    env: [{ name: "CLAUDE_CODE_IS_COWORK" }],
    sessionEnv: ["CLAUDE_CODE_SESSION_ID"]
  },
  {
    id: "claude-code",
    name: "Claude Code",
    env: [
      { name: "CLAUDECODE", value: "1" },
      { name: "CLAUDE_CODE_SESSION_ID" }
    ],
    sessionEnv: ["CLAUDE_CODE_SESSION_ID"]
  },
  {
    id: "opencode",
    name: "OpenCode",
    env: [
      { name: "OPENCODE", value: "1" },
      { name: "OPENCODE_PID" }
    ]
  },
  {
    id: "devin",
    name: "Devin",
    env: [
      { name: "DEVIN_DIR" },
      { name: "DEVIN_DISABLE_HISTEXPAND" }
    ]
  },
  {
    id: "droid",
    name: "Factory Droid",
    env: [{ name: "FACTORY_ENV", value: "production" }]
  },
  {
    id: "gemini",
    name: "Gemini CLI",
    env: [{ name: "GEMINI_CLI", value: "1" }]
  },
  {
    id: "grok",
    name: "Grok",
    env: [
      { name: "GROK_AGENT", value: "1" },
      { name: "GROK_SESSION_ID" }
    ],
    sessionEnv: ["GROK_SESSION_ID"]
  },
  {
    id: "antigravity",
    name: "Antigravity",
    env: [
      { name: "ANTIGRAVITY_AGENT", value: "1" },
      { name: "ANTIGRAVITY_TRAJECTORY_ID" }
    ],
    sessionEnv: ["ANTIGRAVITY_TRAJECTORY_ID"]
  },
  {
    id: "bolt",
    name: "Bolt",
    env: [
      { name: "BOLT_ENV" },
      { name: "BOLT_ORIGIN" },
      { name: "BOLT_SERVER_URL" }
    ]
  },
  {
    id: "pi",
    name: "Pi",
    env: [{ name: "PI_CODING_AGENT", value: "true" }]
  },
  {
    id: "replit",
    name: "Replit",
    env: [{ name: "REPLIT_SESSION" }],
    sessionEnv: ["REPLIT_SESSION"]
  },
  {
    id: "rork",
    name: "Rork",
    env: [{ name: "RORK_API_URL" }]
  },
  {
    id: "kiro",
    name: "Kiro",
    env: [{ name: "KIRO_SESSION_ID" }],
    sessionEnv: ["KIRO_SESSION_ID"]
  },
  {
    id: "muse",
    name: "Muse Code",
    env: [{ name: "MUSE_RELEASE_INFO" }]
  },
  {
    id: "muse-agent",
    name: "Muse",
    env: [
      { name: "JARVIS_HATCHLING_ID" },
      { name: "HATCH_API_SOCKET" }
    ],
    sessionEnv: ["JARVIS_SESSION_ID"]
  },
  {
    id: "cline",
    name: "Cline",
    env: [{ name: "CLINE_WRAPPER_PATH" }]
  },
  {
    id: "kilocode",
    name: "Kilo Code",
    env: [
      { name: "KILO", value: "1" },
      { name: "KILOCODE_VERSION" },
      { name: "KILO_RUN_ID" }
    ],
    sessionEnv: ["KILO_RUN_ID"]
  },
  {
    id: "copilot",
    name: "GitHub Copilot CLI",
    env: [
      { name: "COPILOT_CLI", value: "1" },
      { name: "COPILOT_AGENT_SESSION_ID" },
      { name: "COPILOT_RUN_APP", value: "1" }
    ],
    sessionEnv: ["COPILOT_AGENT_SESSION_ID"]
  },
  {
    id: "instinct",
    name: "Instinct",
    env: [
      { name: "INSTINCT_OUTER_TOOL_USE_ID", value: (value) => value.length > 0 },
      {
        name: "INSTINCT_OUTER_TOOL_USE_STARTED_AT",
        value: (value) => value.length > 0
      },
      {
        name: "INSTINCT_OUTER_TOOL_USE_TIMEOUT_SECONDS",
        value: (value) => value.length > 0
      }
    ]
  }
] satisfies readonly AgentDefinition[];
