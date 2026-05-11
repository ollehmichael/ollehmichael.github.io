# Agent Skills Directory

## Overview

This directory contains **Agent Skills** for GitHub Copilot - specialized capabilities that help Copilot perform domain-specific tasks in your project. Skills are automatically loaded when relevant to your request, providing specialized instructions, workflows, and resources without cluttering context.

Agent Skills follow the [open standard](https://agentskills.io/) and work across multiple AI agents including GitHub Copilot in VS Code, GitHub Copilot CLI, and GitHub Copilot coding agent.

---

## What Are Agent Skills?

Agent Skills are folders containing:

- **Instructions**: Step-by-step guidelines for specialized tasks
- **Scripts**: Reusable code templates or automation scripts
- **Examples**: Reference implementations and sample outputs
- **Resources**: Documentation, configuration files, or other supporting materials

### Skills vs. Custom Instructions

| Aspect          | Agent Skills                                                | Custom Instructions                    |
| --------------- | ----------------------------------------------------------- | -------------------------------------- |
| **Purpose**     | Teach specialized capabilities and workflows                | Define coding standards and guidelines |
| **Portability** | Works across VS Code, Copilot CLI, and Copilot coding agent | VS Code and GitHub.com only            |
| **Content**     | Instructions, scripts, examples, and resources              | Instructions only                      |
| **Scope**       | Task-specific, loaded on-demand                             | Always applied (or via glob patterns)  |
| **Standard**    | Open standard (agentskills.io)                              | VS Code-specific                       |

---

## When to Create a Skill

Create a skill when you want to:

✅ **Define specialized workflows** - Testing, debugging, deployment processes  
✅ **Include supporting resources** - Scripts, templates, examples alongside instructions  
✅ **Create reusable capabilities** - Use across different AI tools and team members  
✅ **Teach domain expertise** - Project-specific workflows, integration patterns, troubleshooting steps  
✅ **Reduce repetition** - Avoid explaining the same context in every conversation

**Examples:**

- Investigation workflows for cross-service debugging
- Deployment procedures for multi-service releases
- Data migration and content update processes
- Performance testing and load simulation
- Security audit and compliance checks

---

## How to Create a Skill

### Directory Structure

Each skill lives in its own subdirectory under `.github/skills/`:

```
.github/skills/
├── README.md                    # This file
├── investigate/                 # Example skill
│   ├── SKILL.md                # Required: Skill definition
│   ├── debugging-checklist.md  # Optional: Supporting resource
│   └── examples/               # Optional: Example scenarios
└── your-new-skill/             # Your skill
    ├── SKILL.md                # Required
    ├── script.js               # Optional: Helper scripts
    └── templates/              # Optional: Templates
```

### Step-by-Step Creation

1. **Create a subdirectory** under `.github/skills/`

   ```bash
   mkdir -p .github/skills/your-skill-name
   ```

2. **Create `SKILL.md`** with YAML frontmatter and instructions
3. **Add supporting resources** (optional) - scripts, templates, examples

4. **Test the skill** - Ask Copilot to perform the task described in your skill

---

## SKILL.md File Format

Every skill requires a `SKILL.md` file with this structure:

```markdown
---
name: skill-name
description: Clear description of what the skill does and when to use it
---

# Skill Instructions

Your detailed instructions, guidelines, and examples go here...

## What This Skill Does

[Explain the purpose and capabilities]

## When to Use This Skill

[Describe scenarios where this skill should be activated]

## Step-by-Step Procedure

1. [First step]
2. [Second step]
3. [Third step]

## Examples

### Example Input

[Show what kind of request triggers this skill]

### Example Output

[Show what the skill produces]

## Resources

- [Reference to script](./script.js)
- [Reference to template](./template.md)
```

### YAML Frontmatter (Required)

| Field         | Required | Description                            | Constraints                                                  |
| ------------- | -------- | -------------------------------------- | ------------------------------------------------------------ |
| `name`        | ✅ Yes   | Unique identifier for the skill        | Lowercase, hyphens for spaces, max 64 chars                  |
| `description` | ✅ Yes   | What the skill does and when to use it | Be specific about capabilities and use cases, max 1024 chars |

**Good description examples:**

- ✅ "Systematic workflow for debugging cross-service issues by tracing data flow from backend to frontend"
- ✅ "Deploy multi-service releases with proper sequencing, rollback procedures, and monitoring checks"
- ❌ "Helps with debugging" (too vague)
- ❌ "Fix issues" (not specific enough)

### Body Content Guidelines

The skill body should contain:

- **Clear purpose statement** - What the skill helps accomplish
- **Use case triggers** - When Copilot should use this skill
- **Step-by-step procedures** - Detailed workflows to follow
- **Input/output examples** - Show expected behavior
- **Resource references** - Link to supporting files using relative paths

**Reference files using relative paths:**

```markdown
See the [test template](./test-template.js) for structure.
Use the [checklist](./checklist.md) to verify completion.
```

---

## How Copilot Uses Skills

Skills use **progressive disclosure** - loading content only when needed:

### Level 1: Skill Discovery

Copilot always knows which skills are available by reading `name` and `description` from YAML frontmatter. This is lightweight and helps Copilot decide which skills are relevant.

### Level 2: Instructions Loading

When your request matches a skill's description, Copilot loads the `SKILL.md` body into context. Only then do the detailed instructions become available.

### Level 3: Resource Access

Copilot accesses additional files (scripts, examples, docs) only as needed. These don't load until Copilot references them.

**Result:** You can install many skills without consuming context. Skills activate automatically based on your prompt.

---

## Skill Examples

### Example 1: Investigation Skill

```markdown
---
name: investigate
description: Systematic workflow for debugging cross-service issues by tracing data flow and identifying root causes
---

# Bug Investigation Skill

## Purpose

Guide systematic debugging across multi-service architecture.

## When to Use

- User reports unexpected behavior
- Cross-service integration issues
- Data flow problems between backend/frontend/CMS

## Procedure

1. Gather symptoms using the symptom checklist
2. Identify affected services using the decision tree
3. Trace data flow from source to destination
4. Document findings in investigation report

## Resources

- [Symptom Checklist](./symptom-checklist.md)
- [Service Decision Tree](./decision-tree.md)
```

### Example 2: Testing Skill

```markdown
---
name: webapp-testing
description: Create and run comprehensive tests for React components using Jest and Safetest
---

# Web Application Testing

## Purpose

Generate test suites for React components with proper mocking and coverage.

## When to Use

- Creating new components
- Refactoring existing code
- Investigating test failures

## Procedure

1. Analyze component props and state
2. Identify test scenarios (happy path, edge cases, errors)
3. Generate test file using template
4. Run tests and verify coverage

## Resources

- [Test Template](./test-template.js)
- [Example Tests](./examples/)
```

---

## Best Practices

### ✅ DO:

- **Be specific in descriptions** - Help Copilot decide when to load the skill
- **Provide clear step-by-step workflows** - Make procedures easy to follow
- **Include examples** - Show expected input/output patterns
- **Reference supporting resources** - Link to scripts, templates, examples
- **Test your skills** - Verify they work as intended before committing
- **Use relative paths** - `./script.js` not `/absolute/path/script.js`
- **Keep skills focused** - One skill = one specialized capability
- **Document prerequisites** - List required tools, permissions, environment setup

### ❌ DON'T:

- **Create overly broad skills** - Keep scope narrow and focused
- **Duplicate custom instructions** - Use instructions for coding standards instead
- **Include sensitive data** - No credentials, API keys, or private info
- **Make skills interdependent** - Each skill should be self-contained
- **Use vague descriptions** - Be specific about capabilities and use cases
- **Ignore the standard** - Follow the SKILL.md format exactly

---

## Using Shared Skills

You can use skills created by others:

- [github/awesome-copilot](https://github.com/github/awesome-copilot) - Community collection
- [anthropics/skills](https://github.com/anthropics/skills) - Reference skills

**To use a shared skill:**

1. Browse available skills in repositories
2. Copy the skill directory to `.github/skills/`
3. Review and customize `SKILL.md` for your needs
4. Modify or add resources as needed

⚠️ **Always review shared skills** before using them to ensure they meet your requirements and security standards.

---

## Enabling Agent Skills

Agent Skills support is currently in preview and only available in [VS Code Insiders](https://code.visualstudio.com/insiders/).

**To enable:**

1. Install VS Code Insiders
2. Open Settings (Cmd+,)
3. Search for `chat.useAgentSkills`
4. Enable the setting

---

## Current Skills in This Directory

- **investigate** - Cross-service bug investigation workflow

_Add new skills as the project evolves._

---

## Related Resources

- [VS Code Agent Skills Documentation](https://code.visualstudio.com/docs/copilot/customization/agent-skills)
- [Agent Skills Standard](https://agentskills.io/)
- [Custom Instructions](.github/instructions/) - For coding standards and guidelines

---

## Questions?

- Review the [official Agent Skills documentation](https://code.visualstudio.com/docs/copilot/customization/agent-skills)
- Check the [Agent Skills specification](https://agentskills.io/)
- Explore the [reference skills repository](https://github.com/anthropics/skills)
- Ask in team discussions about project-specific skill needs

**Remember:** Skills are for specialized workflows and capabilities. For coding standards and guidelines, use [custom instructions](.github/instructions/) instead.
