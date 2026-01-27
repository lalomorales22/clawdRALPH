# clawdRALPH

**The Autonomous Multi-Channel AI Development Agent**

clawdRALPH combines the powerful multi-channel messaging infrastructure of **Clawdbot** with the autonomous iterative development loop of **Ralph** to create a unified platform for AI-driven software development accessible from anywhere.

## Overview

clawdRALPH is a local-first, multi-channel AI development assistant that:

- **Receives development requests** from 13+ messaging platforms (WhatsApp, Telegram, Slack, Discord, Signal, iMessage, Teams, etc.)
- **Executes autonomous coding loops** using the Ralph pattern - fresh context per iteration, persistent memory through git and progress logs
- **Maintains quality gates** with automatic testing, type checking, and browser verification
- **Tracks progress** across iterations with structured PRDs, user stories, and learnings
- **Supports multiple AI models** (Claude, GPT-4, Gemini, Ollama) with failover chains

## Key Features

### From Clawdbot: Multi-Channel Infrastructure

- **13+ Messaging Channels**: WhatsApp (Baileys), Telegram (grammY), Slack (Bolt), Discord, Signal, iMessage, Microsoft Teams, Matrix, and more
- **WebSocket Gateway**: Central control plane managing all connections, sessions, and events
- **Device Nodes**: Native apps for macOS, iOS, Android that execute local actions (camera, screen, notifications)
- **Browser Automation**: Chrome/Chromium control via CDP for web interactions and verification
- **Voice Integration**: Voice Wake and Talk Mode for hands-free interaction
- **Vector Memory**: Semantic search with sqlite-vec for intelligent context retrieval
- **70+ Skills**: Extensible tool ecosystem covering GitHub, Notion, Obsidian, and more

### From Ralph: Autonomous Development Loop

- **Fresh Context Windows**: Each iteration spawns a new AI instance - no context carryover, no compound errors
- **PRD-Driven Development**: Structured Product Requirements Documents converted to actionable user stories
- **Quality Gating**: Tests and type checks must pass before commits
- **Progress Tracking**: Append-only learnings log and structured JSON task tracking
- **Pattern Consolidation**: AGENTS.md files preserve discovered conventions for future iterations
- **Browser Verification**: UI changes verified visually, not just compiled
- **Automatic Archiving**: Completed features archived with timestamps

### New in clawdRALPH: Unified Capabilities

- **Message-to-Code Pipeline**: Send a feature request via WhatsApp, receive a pull request
- **Multi-Project Workspaces**: Manage multiple codebases from a single assistant
- **Distributed Development**: Start a task on Telegram, monitor on Slack, review on Discord
- **Real-time Progress Updates**: Stream development progress to your preferred channel
- **Collaborative Loops**: Multiple users can observe and interact with autonomous loops
- **Smart Context Bridging**: Conversation context informs PRD generation
- **Automated PR Creation**: Completed features automatically create GitHub PRs
- **Visual Progress Dashboard**: Web UI showing loop status, progress, and metrics

## Architecture

```
┌────────────────────────────────────────────────────────────────────┐
│                     MESSAGING CHANNELS                              │
│  WhatsApp │ Telegram │ Slack │ Discord │ Signal │ Teams │ Matrix   │
└─────────────────────────────┬──────────────────────────────────────┘
                              │
                              ▼
                 ┌────────────────────────┐
                 │     clawdRALPH         │
                 │       GATEWAY          │
                 │                        │
                 │  • Session Management  │
                 │  • Channel Routing     │
                 │  • Auth & Pairing      │
                 │  • Event Orchestration │
                 └───────────┬────────────┘
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
          ▼                  ▼                  ▼
   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐
   │ RALPH LOOP  │   │  BROWSER    │   │   MEMORY    │
   │   ENGINE    │   │   AGENT     │   │   SYSTEM    │
   │             │   │             │   │             │
   │ • PRD Parse │   │ • CDP Ctrl  │   │ • Vector DB │
   │ • Story Sel │   │ • Verify UI │   │ • Embeddings│
   │ • Code Gen  │   │ • Snapshots │   │ • Git Hist  │
   │ • QA Gates  │   │ • Form Fill │   │ • Progress  │
   │ • Commit    │   │             │   │             │
   └─────────────┘   └─────────────┘   └─────────────┘
          │                  │                  │
          └──────────────────┼──────────────────┘
                             │
                             ▼
                 ┌────────────────────────┐
                 │     MODEL PROVIDERS    │
                 │                        │
                 │  Anthropic │ OpenAI    │
                 │  Google    │ Ollama    │
                 │  Bedrock   │ Local     │
                 └────────────────────────┘
```

## Core Concepts

### The Ralph Loop Pattern

1. **PRD Creation**: User describes feature via any channel → converted to structured PRD
2. **Story Breakdown**: PRD converted to prioritized, dependency-ordered user stories
3. **Iteration Loop**: For each story:
   - Fresh AI context reads PRD, progress.txt, and AGENTS.md
   - Implements single story
   - Runs quality checks (tests, typecheck)
   - Commits on success
   - Updates progress tracking
   - Logs learnings
4. **Completion**: All stories pass → feature complete → PR created

### Multi-Channel Routing

- **Allowlists**: Control which contacts/groups can trigger development
- **Channel Modes**: Different channels for different purposes (e.g., Telegram for requests, Slack for status)
- **Mention Gating**: Require @mention to activate in group chats
- **Session Isolation**: Separate contexts for different projects/users

### Memory Systems

| System | Purpose | Persistence |
|--------|---------|-------------|
| **Git History** | Long-term code memory | Permanent |
| **progress.txt** | Iteration learnings | Per-feature |
| **prd.json** | Task tracking | Per-feature |
| **Vector DB** | Semantic search | Session-scoped |
| **AGENTS.md** | Pattern documentation | Per-directory |

## Technology Stack

### Core Runtime
- **TypeScript 5.9** with strict mode
- **Node.js 22+** (ESM modules)
- **pnpm** for package management

### Gateway & Communication
- **Hono** - HTTP/WebSocket server
- **Commander.js** - CLI framework
- **Baileys** - WhatsApp Web
- **grammY** - Telegram
- **@slack/bolt** - Slack
- **discord.js** - Discord

### AI & ML
- **Anthropic SDK** - Claude models (primary)
- **OpenAI SDK** - GPT models
- **Google AI** - Gemini models
- **Ollama** - Local models
- **sqlite-vec** - Vector embeddings

### Development Loop
- **jq** - JSON processing
- **Git** - Version control & memory
- **Vitest** - Testing framework
- **Playwright** - Browser automation

### Native Apps
- **SwiftUI** - macOS/iOS apps
- **Kotlin Compose** - Android app

## Directory Structure

```
clawdRALPH/
├── src/
│   ├── entry.ts              # CLI entry point
│   ├── gateway/              # WebSocket gateway server
│   ├── channels/             # Messaging channel implementations
│   │   ├── telegram/
│   │   ├── discord/
│   │   ├── slack/
│   │   ├── signal/
│   │   ├── whatsapp/
│   │   └── routing/
│   ├── ralph/                # Autonomous loop engine
│   │   ├── loop.ts           # Core iteration logic
│   │   ├── prd.ts            # PRD parsing & management
│   │   ├── stories.ts        # Story selection & ordering
│   │   ├── quality.ts        # Test/typecheck gates
│   │   └── progress.ts       # Progress tracking
│   ├── agents/               # AI agent runtime
│   ├── providers/            # Model providers
│   ├── browser/              # Browser automation
│   ├── memory/               # Vector DB & embeddings
│   ├── skills/               # Tool implementations
│   └── config/               # Configuration management
├── apps/
│   ├── macos/                # SwiftUI menu bar app
│   ├── ios/                  # iOS companion app
│   └── android/              # Android app
├── ui/
│   ├── web/                  # Web dashboard
│   └── flowchart/            # Process visualization
├── skills/                   # Bundled skill definitions
├── extensions/               # Plugin ecosystem
├── docs/                     # Documentation
└── test/                     # Test suites
```

## Configuration

Configuration is stored in `~/.clawdralph/config.json` (JSON5 format):

```json5
{
  // Gateway settings
  gateway: {
    port: 18789,
    bind: "127.0.0.1"
  },

  // AI Model configuration
  models: {
    primary: "anthropic/claude-opus-4-5",
    fallback: ["anthropic/claude-sonnet-4", "openai/gpt-4-turbo"],
    reasoning: "high"  // off | minimal | low | medium | high | xhigh
  },

  // Messaging channels
  channels: {
    telegram: {
      token: "${TELEGRAM_BOT_TOKEN}",
      allowlist: ["@username", "group_id"]
    },
    slack: {
      token: "${SLACK_BOT_TOKEN}",
      channels: ["#dev-requests"]
    }
    // ... more channels
  },

  // Ralph loop settings
  ralph: {
    maxIterations: 10,
    qualityGates: {
      tests: true,
      typecheck: true,
      browserVerify: true
    },
    autoArchive: true,
    autoPR: true
  },

  // Workspace configuration
  workspaces: {
    default: "~/projects",
    allowed: ["~/projects", "~/work"]
  }
}
```

## Usage

### Installation

```bash
npm install -g clawdralph@latest
clawdralph onboard --install-daemon
```

### Quick Start

```bash
# Start the gateway
clawdralph gateway

# Send a feature request (from any connected channel)
# "Build a user authentication system with JWT tokens"

# Monitor progress
clawdralph status

# View active loops
clawdralph loops list
```

### CLI Commands

```bash
clawdralph gateway          # Start the gateway server
clawdralph agent            # Run agent in standalone mode
clawdralph loop start       # Start autonomous loop for current project
clawdralph loop status      # Check loop progress
clawdralph loop stop        # Stop running loop
clawdralph prd create       # Interactive PRD generation
clawdralph prd convert      # Convert markdown PRD to JSON
clawdralph channels list    # Show connected channels
clawdralph config           # Manage configuration
clawdralph skills list      # Show available skills
```

### Message Commands

From any connected messaging channel:

```
/prd <description>     - Start PRD generation for a feature
/loop start            - Begin autonomous implementation
/loop status           - Get current progress
/loop pause            - Pause the loop
/story <id>            - Get details on a specific story
/progress              - Show progress.txt contents
/pr create             - Create pull request for completed feature
```

## Development

```bash
# Clone and setup
git clone https://github.com/yourorg/clawdralph.git
cd clawdralph
pnpm install

# Development mode
pnpm dev

# Build
pnpm build

# Test
pnpm test

# Lint
pnpm lint
```

## Security Considerations

- **Local-First**: All data stays on your devices by default
- **Sandbox Isolation**: Non-main sessions run in Docker containers
- **Allowlists**: Explicit control over who can trigger development
- **No Cloud Sync**: Git is the only remote (if you push)
- **Credential Management**: Secure keychain storage for API keys
- **Quality Gates**: Prevents committing broken or insecure code

## Comparison

| Feature | Clawdbot | Ralph | clawdRALPH |
|---------|----------|-------|------------|
| Multi-channel messaging | ✅ 13+ channels | ❌ | ✅ 13+ channels |
| Autonomous coding loop | ❌ | ✅ | ✅ |
| Fresh context per iteration | ❌ | ✅ | ✅ |
| PRD-driven development | ❌ | ✅ | ✅ |
| Quality gates | Partial | ✅ | ✅ |
| Browser verification | ✅ | ✅ | ✅ |
| Voice integration | ✅ | ❌ | ✅ |
| Native apps | ✅ | ❌ | ✅ |
| Vector memory | ✅ | ❌ | ✅ |
| Progress streaming | ❌ | ❌ | ✅ |
| Multi-project workspaces | Partial | ❌ | ✅ |

## License

MIT License - See [LICENSE](LICENSE) for details.

## Credits

clawdRALPH builds upon:
- **Clawdbot** - Multi-channel AI assistant infrastructure
- **Ralph** - Autonomous AI coding loop pattern by Geoffrey Huntley
- **Pi Agent** - Agent runtime by Mario Zechner

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## Support

- Documentation: [docs.clawdralph.dev](https://docs.clawdralph.dev)
- Issues: [GitHub Issues](https://github.com/yourorg/clawdralph/issues)
- Discord: [Join our server](https://discord.gg/clawdralph)
