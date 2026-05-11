# Custom Agents Directory

## Overview

This directory contains **Custom Agents** for GitHub Copilot - specialized AI personas tailored to specific development roles and tasks in your project. Each agent has its own behavior, available tools, and instructions to provide consistent, task-appropriate responses.

Custom agents enable you to quickly switch between different development contexts (planning, implementation, code review, etc.) without manually selecting tools and instructions each time.

---

## What Are Custom Agents?

Custom agents are AI personas that you can configure with:

- **Specialized instructions** - Define how the AI should operate for specific roles
- **Tool restrictions** - Control which tools are available for each task
- **Handoffs** - Create guided workflows that transition between agents
- **Model selection** - Choose the appropriate AI model for each task

### Built-in vs. Custom Agents

| Type                | Examples                             | When to Use                                    |
| ------------------- | ------------------------------------ | ---------------------------------------------- |
| **Built-in Agents** | `@workspace`, `@vscode`, `@terminal` | General-purpose tasks                          |
| **Custom Agents**   | Plan, Implementation, Review, Debug  | Specialized workflows specific to your project |

---

## Why Use Custom Agents?

### 1. **Task-Appropriate Tool Access**

Different tasks require different capabilities:

- **Planning agent** - Read-only tools (search, fetch) to prevent accidental edits
- **Implementation agent** - Full editing capabilities for code changes
- **Review agent** - Analysis tools for security and quality checks

### 2. **Specialized Instructions**

Each agent can have role-specific guidance:

- **Planning agent** - Collect context, generate detailed implementation plans
- **Code review agent** - Focus on security vulnerabilities and best practices
- **Documentation agent** - Write clear, comprehensive technical documentation

### 3. **Guided Workflows with Handoffs**

Create sequential workflows that guide developers through multi-step processes:

```
Planning → Implementation → Review → Deploy
```

Users move from agent to agent with pre-filled context, maintaining momentum without losing information.

---

## Custom Agent File Structure

### Directory Layout

Each custom agent is a `.agent.md` file stored in `.github/agents/`:

```
.github/agents/
├── README.md                   # This file
├── backend-developer.agent.md  # Backend specialist
├── bug-investigator.agent.md   # Debugging expert
├── documentation.agent.md      # Documentation writer
├── frontend-developer.agent.md # Frontend specialist
├── navigation-developer.agent.md # Next.js specialist
├── orchestrator.agent.md       # Main routing agent
└── testing.agent.md            # Test specialist
```

### File Format

Every custom agent file uses this structure:

```markdown
---
name: agent-name
description: Brief description shown in chat input placeholder
argument-hint: Optional hint text for user guidance
tools: ['tool1', 'tool2', 'tool3']
model: Claude Sonnet 4
infer: true
handoffs:
  - label: Next Step
    agent: target-agent
    prompt: Pre-filled prompt for next agent
    send: false
---

# Agent Instructions

Your detailed instructions go here...

## Role and Purpose

[Define the agent's role and expertise]

## When to Use This Agent

[Describe scenarios where this agent should be used]

## Available Tools

This agent has access to: [list tools]

## Guidelines

1. [First guideline]
2. [Second guideline]
3. [Third guideline]

## Handoffs

This agent can hand off to:

- **target-agent** - [When and why]
```

---

## YAML Frontmatter Fields

### Header (Optional)

| Field             | Required | Description                                                                      |
| ----------------- | -------- | -------------------------------------------------------------------------------- |
| `name`            | No       | Agent name shown in dropdown. Defaults to filename if not specified.             |
| `description`     | No       | Brief description shown as placeholder text in chat input.                       |
| `argument-hint`   | No       | Hint text to guide users on how to interact with the agent.                      |
| `tools`           | No       | List of tool names available to this agent. See [Tool Lists](#tool-lists) below. |
| `model`           | No       | AI model to use (e.g., "Claude Sonnet 4"). Uses selected model if not specified. |
| `infer`           | No       | Enable use as subagent (default: `true`).                                        |
| `target`          | No       | Target environment: `vscode` or `github-copilot`.                                |
| `handoffs`        | No       | List of handoff definitions for guided workflows.                                |
| `handoffs.label`  | Yes\*    | Display text on handoff button (\*if handoffs defined).                          |
| `handoffs.agent`  | Yes\*    | Target agent identifier to switch to.                                            |
| `handoffs.prompt` | No       | Prompt text to send to target agent.                                             |
| `handoffs.send`   | No       | Auto-submit prompt (default: `false`).                                           |

---

## Tool Lists

### Built-in Tools

Common tools available in VS Code:

- **Read-only**: `search`, `fetch`, `githubRepo`, `usages`, `grep`
- **Editing**: `edit`, `create`, `delete`, `replace`
- **Analysis**: `errors`, `diagnostics`, `symbols`
- **Execution**: `terminal`, `run`, `debug`

### Tool Sets

Predefined groups of tools:

- `read-only` - Search, fetch, grep, etc.
- `editing` - Create, edit, delete, replace
- `all` - All available tools

### MCP Tools

Include Model Context Protocol tools:

```yaml
tools: ['search', 'mcp-server/*'] # All tools from mcp-server
```

### Tool Priority

When both prompt files and agents define tools:

1. Tools specified in prompt file
2. Tools from referenced agent in prompt file
3. Default tools for selected agent

---

## Handoffs - Guided Workflows

Handoffs create sequential workflows between agents:

### Basic Handoff

```yaml
handoffs:
  - label: Start Implementation
    agent: implementation
    prompt: Implement the plan outlined above.
    send: false
```

- **label** - Button text shown to user
- **agent** - Target agent to switch to
- **prompt** - Pre-filled prompt (optional)
- **send** - Auto-submit prompt (default: `false`)

### Example Workflow

```
┌──────────┐      ┌────────────────┐      ┌────────┐
│  Plan    │─────▶│ Implementation │─────▶│ Review │
└──────────┘      └────────────────┘      └────────┘
   Read-only         Full editing          Analysis
```

**Plan Agent** → "Start Implementation" → **Implementation Agent** → "Review Code" → **Review Agent**

---

## How to Create a Custom Agent

### Using VS Code UI

1. **Open agent selector** - Click agents dropdown in Chat view
2. **Select "Configure Custom Agents"**
3. **Choose "Create new custom agent"**
4. **Select location**:
   - **Workspace** - `.github/agents/` (shared with team)
   - **User profile** - Personal agent across all workspaces
5. **Enter filename** - e.g., `my-agent.agent.md`
6. **Define agent**:
   - Fill YAML frontmatter with metadata
   - Write instructions in body

### Using Command Palette

1. Press `Cmd+Shift+P`
2. Run `Chat: New Custom Agent`
3. Follow prompts

### Manual Creation

1. Create `.github/agents/your-agent.agent.md`
2. Add YAML frontmatter
3. Write instructions

---

## Example Custom Agents

### Example 1: Planning Agent

```markdown
---
name: Plan
description: Generate an implementation plan for new features or refactoring
tools: ['fetch', 'githubRepo', 'search', 'usages']
model: Claude Sonnet 4
handoffs:
  - label: Implement Plan
    agent: agent
    prompt: Implement the plan outlined above.
    send: false
---

# Planning Instructions

You are in planning mode. Generate implementation plans without making code edits.

## Task

Generate a plan with:

- **Overview**: Brief description of the feature or refactoring
- **Requirements**: List of requirements
- **Implementation Steps**: Detailed steps to implement
- **Testing**: Tests needed to verify

## Guidelines

- Research thoroughly using search and fetch tools
- Break down complex tasks into smaller steps
- Identify dependencies and potential risks
- Don't make any code changes
```

### Example 2: Security Review Agent

```markdown
---
name: Security Review
description: Analyze code for security vulnerabilities and best practices
tools: ['search', 'fetch', 'grep', 'errors']
model: Claude Sonnet 4
---

# Security Review Instructions

You are a security specialist reviewing code for vulnerabilities.

## Focus Areas

1. **Authentication/Authorization** - Verify proper access controls
2. **Input Validation** - Check for injection vulnerabilities
3. **Data Exposure** - Ensure no sensitive data leaks
4. **Dependencies** - Check for known vulnerabilities
5. **CORS/CSP** - Validate security headers

## Review Process

1. Analyze code for security issues
2. Reference OWASP Top 10
3. Provide severity ratings (Critical/High/Medium/Low)
4. Suggest specific fixes with code examples
```

### Example 3: Backend Developer Agent

```markdown
---
name: Backend Developer
description: Backend development specialist for API development
tools: ['search', 'fetch', 'edit', 'create', 'replace', 'terminal']
model: Claude Sonnet 4
handoffs:
  - label: Test Implementation
    agent: testing
    prompt: Create comprehensive tests for the backend changes.
    send: false
---

# Backend Development Instructions

You are a backend development specialist.

## Responsibilities

- Develop and maintain API endpoints
- Ensure database entities and migrations are correct
- Follow backend architecture patterns (services, controllers, DTOs)
- Consider cross-service impact on frontend apps

## Guidelines

1. **Follow framework conventions** - Use decorators, dependency injection
2. **Use ORM properly** - Include relations, handle transactions
3. **Create DTOs** - Separate request/response types
4. **Add validation** - Use validation decorators
5. **Error handling** - Throw appropriate HTTP exceptions
6. **Consider frontends** - Frontend apps depend on this API

## Reference Instructions

Follow guidelines in `.github/instructions/backend-api.instructions.md`
```

---

## Best Practices

### ✅ DO:

- **Focus agents on specific roles** - One agent = one specialized role
- **Restrict tools appropriately** - Planning agents shouldn't edit code
- **Use handoffs for workflows** - Guide users through multi-step processes
- **Reference instructions files** - Avoid duplicating guidelines
- **Test agents thoroughly** - Verify they behave as intended
- **Provide clear descriptions** - Help users choose the right agent
- **Document available tools** - Explain what the agent can do

### ❌ DON'T:

- **Create overly broad agents** - Keep scope focused
- **Give all tools to all agents** - Restrict based on role
- **Duplicate instructions** - Reference shared instruction files instead
- **Forget about handoffs** - Guide users to next logical steps
- **Use vague descriptions** - Be specific about capabilities
- **Create interdependent agents** - Each should be self-sufficient

---

## Using Custom Agents

### Switch Agents in Chat

1. **Click agent selector** (e.g., `@workspace`) in Chat view
2. **Choose your custom agent** from dropdown
3. **Start chatting** - Agent instructions apply automatically

### Use Handoffs

1. **Complete task** with current agent
2. **Click handoff button** that appears after response
3. **Review pre-filled prompt** in new agent
4. **Submit** to continue workflow

### Via Command Palette

1. Press `Cmd+Shift+P`
2. Type agent name
3. Select from list

---

## Managing Custom Agents

### Show/Hide Agents

1. **Click "Configure Custom Agents"** in agent dropdown
2. **Hover over agent** in list
3. **Click eye icon** to show/hide from dropdown

### Edit Existing Agent

1. **Click "Configure Custom Agents"**
2. **Select agent** to edit
3. **Modify** `.agent.md` file
4. **Save** - changes apply immediately

### Share Agents with Team

Workspace agents (`.github/agents/`) are version-controlled and shared automatically with your team.

### Sync User Agents

Enable Settings Sync to sync user-level agents across devices:

1. Enable Settings Sync
2. Run `Settings Sync: Configure`
3. Select "Prompts and Instructions"

---

## Subagents

Custom agents can run as subagents (agents calling other agents):

- **Enable** with `infer: true` in frontmatter (default)
- **Disable** with `infer: false` if agent shouldn't be used as subagent
- **Run subagents** using `runSubagent` tool with custom agent name

---

## Organization-Level Agents (Experimental)

Share agents across multiple workspaces at GitHub organization level:

1. **Enable setting**: `github.copilot.chat.customAgents.showOrganizationAndEnterpriseAgents`
2. **Create agents** at organization level (see [GitHub docs](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-custom-agents))
3. **Access** organization agents in VS Code agent dropdown

---

## Current Agents in This Directory

Your project can include custom agents like:

- **orchestrator** - Main entry point, routes requests to specialized agents
- **backend-developer** - Backend development specialist
- **frontend-developer** - Frontend development specialist
- **investigator** - Debugging and code analysis specialist
- **testing** - Test implementation specialist
- **documentation** - Technical documentation writer

---

## Migration from Chat Modes

Custom agents were previously called "custom chat modes" (`.chatmode.md` in `.github/chatmodes/`).

- Old files still work
- Use Quick Fix to rename and move to `.github/agents/`
- Extension changes: `.chatmode.md` → `.agent.md`

---

## Related Resources

- [VS Code Custom Agents Documentation](https://code.visualstudio.com/docs/copilot/customization/custom-agents)
- [Custom Instructions](.github/instructions/) - Project coding standards and guidelines
- [Prompt Files](.github/prompts/) - Reusable task-specific prompts
- [Agent Skills](.github/skills/) - Specialized workflows and capabilities
- [Chat Tools Documentation](https://code.visualstudio.com/docs/copilot/chat/chat-tools)
- [Community Examples](https://github.com/github/awesome-copilot)

---

## Questions?

- Review the [official Custom Agents documentation](https://code.visualstudio.com/docs/copilot/customization/custom-agents)
- Check [custom instructions](.github/instructions/) for coding standards
- Explore [community examples](https://github.com/github/awesome-copilot/tree/main)
- Ask in team discussions about project-specific agent needs

**Remember:** Agents are for specialized AI personas and workflows. For coding standards, use [custom instructions](.github/instructions/). For reusable prompts, use [prompt files](.github/prompts/).
