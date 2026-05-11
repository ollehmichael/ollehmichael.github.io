# Custom Instructions Directory

## Overview

This directory contains **Custom Instructions** for GitHub Copilot - common guidelines and rules that automatically influence how AI generates code and handles development tasks in your project. Instead of manually including context in every chat prompt, custom instructions ensure consistent AI responses that align with coding practices and project requirements.

Custom instructions define coding standards, best practices, and project-specific conventions that apply automatically based on file type or context.

---

## What Are Custom Instructions?

Custom instructions are Markdown files containing:

- **Coding standards** - Style guides, naming conventions, formatting rules
- **Best practices** - Security guidelines, performance considerations, error handling
- **Project conventions** - Architecture patterns, file organization, comment styles
- **Framework-specific rules** - React patterns, NestJS conventions, TypeScript usage

### Instructions vs. Other Customizations

| Type                    | Purpose                         | When Applied                     | Example Use Case                        |
| ----------------------- | ------------------------------- | -------------------------------- | --------------------------------------- |
| **Custom Instructions** | Coding standards and guidelines | Automatically based on file type | "Use Material-UI components for all UI" |
| **Custom Agents**       | Specialized AI personas         | When agent is selected           | Planning agent, Review agent            |
| **Prompt Files**        | Reusable task prompts           | On-demand via `/command`         | Generate React form, Review API         |
| **Agent Skills**        | Specialized workflows           | Auto-loaded when relevant        | Bug investigation, Deployment           |

---

## Types of Instruction Files

VS Code supports three types of instruction files:

### 1. Single `.github/copilot-instructions.md`

**Location**: `.github/copilot-instructions.md` (workspace root)

**Applies to**: All chat requests in the workspace (always active)

**Use for**: General project-wide coding standards

```markdown
# General Coding Standards

- Use TypeScript for all code
- Follow component library design patterns
- Write comprehensive JSDoc comments
- Use conventional commits
```

### 2. Multiple `.instructions.md` Files

**Location**: `.github/instructions/` (workspace) or user profile

**Applies to**: Specific file types via `applyTo` glob patterns

**Use for**: Language-specific or service-specific guidelines

```
.github/instructions/
├── backend-api.instructions.md      # applyTo: "backend/**"
├── frontend.instructions.md         # applyTo: "**/*.tsx"
└── testing.instructions.md          # applyTo: "**/*.test.ts"
```

### 3. `AGENTS.md` Files

**Location**: Workspace root or subfolders (experimental)

**Applies to**: All AI agents in workspace

**Use for**: Guidelines for multiple AI agents

---

## Instruction File Structure

### Format for `.instructions.md` Files

```markdown
---
name: Instruction Name
description: Brief description of these instructions
applyTo: '**/*.tsx'
---

# Instructions Content

Your guidelines and rules go here...

## Section 1: Coding Standards

[Your standards]

## Section 2: Best Practices

[Your practices]
```

### YAML Frontmatter (Optional)

| Field         | Description                                                                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`        | Name shown in UI. Defaults to filename if not specified.                                                                                                      |
| `description` | Short description of the instructions.                                                                                                                        |
| `applyTo`     | Glob pattern for automatic application (e.g., `"**/*.tsx"`, `"backend/**"`). Use `"**"` for all files. If omitted, instructions aren't applied automatically. |

### Body Content

Instructions should be:

- **Clear and specific** - Avoid vague guidelines
- **Self-contained** - Each instruction is a single statement
- **Short** - Keep instructions concise
- **Actionable** - Provide concrete guidance

**Reference files** using Markdown links:

```markdown
Follow the [backend architecture](../../docs/backend-architecture.md).
Use the [error handling patterns](./error-handling-examples.md).
```

**Reference agent tools** using `#tool:` syntax:

```markdown
Use #tool:search to find similar implementations.
```

---

## Creating Instruction Files

### Using VS Code UI

1. **Open Chat view** → Click gear icon (Configure Chat)
2. **Select "Chat Instructions"** → "New instruction file"
3. **Choose location**:
   - **Workspace** - `.github/instructions/` (shared with team)
   - **User profile** - Personal instructions across all workspaces
4. **Enter filename** - e.g., `backend-api.instructions.md`
5. **Author instructions**:
   - Add YAML frontmatter (optional)
   - Write guidelines in body

### Using Command Palette

1. Press `Cmd+Shift+P`
2. Run `Chat: New Instructions File`
3. Follow prompts

### Manual Creation

1. Create file in `.github/instructions/`
2. Add YAML frontmatter with `applyTo` pattern
3. Write instructions in Markdown

---

## Apply Instructions

### Automatic Application

Instructions apply automatically based on `applyTo` glob patterns:

```yaml
---
applyTo: 'backend/**'
---
```

This applies to:

- ✅ Creating or modifying files in `backend/`
- ❌ Read operations (typically not applied for reading)

### Manual Attachment

Attach instructions to specific chat prompts:

1. **In Chat view** → Click `+` (Add Context)
2. **Select "Instructions"**
3. **Choose instruction file** from list
4. **Submit prompt** - Instructions apply to this request

### Priority and Combination

When multiple instruction files apply:

- VS Code **combines** all applicable instructions
- No specific order is guaranteed
- Keep instructions complementary, not conflicting

---

## Example Instructions

### Example 1: Backend API Instructions

**File**: `backend-api.instructions.md`

```markdown
---
applyTo: 'backend/**'
---

# Backend API Development Standards

## NestJS Conventions

- Use decorators for dependency injection
- Follow controller → service → repository pattern
- Create DTOs for all request/response types

## TypeORM Best Practices

- Always include necessary relations in queries
- Use transactions for multi-step operations
- Define proper indexes on frequently queried fields

## Error Handling

- Throw appropriate HTTP exceptions (NotFoundException, BadRequestException)
- Never return raw errors to clients
- Log errors with sufficient context

## API Design

- Use RESTful conventions
- Version APIs with `/api/v1/` prefix
- Document all endpoints with OpenAPI/Swagger decorators
```

### Example 2: Frontend React Instructions

**File**: `frontend.instructions.md`

```markdown
---
applyTo: 'src/**/*.tsx'
---

# Frontend Standards

## React Patterns

- Use functional components with hooks
- Implement proper cleanup in useEffect
- Avoid prop drilling - use context for deep data

## Styling Guidelines

- Use theme tokens instead of hardcoded colors
- Follow responsive design patterns
- Ensure touch-friendly UI (48x48px minimum)

## State Management

- Keep state close to where it's used
- Use reducers for complex state logic
- Memoize expensive computations with useMemo

## Performance

- Lazy load components with React.lazy()
- Optimize re-renders with React.memo()
- Virtualize long lists
```

### Example 3: Testing Instructions

**File**: `testing.instructions.md`

```markdown
---
applyTo: '**/*.test.{ts,tsx}'
---

# Testing Standards

## Test Structure

- Use Arrange-Act-Assert pattern
- One assertion concept per test
- Descriptive test names: "should X when Y"

## Coverage Requirements

- Minimum 80% line coverage
- 100% coverage for critical paths
- Test edge cases and error conditions

## Best Practices

- Mock external dependencies
- Use fixtures for test data
- Clean up after tests (reset mocks, restore stubs)
- Test behavior, not implementation
```

### Example 4: General Project Instructions

**File**: `.github/copilot-instructions.md`

```markdown
# General Project Standards

## Technology Stack

- TypeScript for all code (no JavaScript)
- Use strict TypeScript mode
- Enable all ESLint rules

## Code Style

- Use 2-space indentation
- Semicolons required
- Single quotes for strings
- Trailing commas in objects/arrays

## Documentation

- Write JSDoc for all public functions
- Include @param and @returns tags
- Add inline comments for complex logic

## Git Workflow

- Follow conventional commits
- Branch naming: feature/, bugfix/, hotfix/
- Require PR reviews before merging

## Security

- Never commit secrets or credentials
- Validate all user input
- Use parameterized queries
- Enable CORS properly
```

---

## Best Practices

### ✅ DO:

- **Keep instructions short and self-contained** - One rule per statement
- **Use multiple files for different contexts** - Language-specific, service-specific
- **Store project instructions in workspace** - Share with team via version control
- **Reference other files** - Avoid duplicating documentation
- **Be specific** - "Use Material-UI Button component" not "Use good components"
- **Test your instructions** - Verify they produce expected behavior
- **Use glob patterns effectively** - Target specific file types or directories

### ❌ DON'T:

- **Write vague instructions** - "Write good code" is not useful
- **Duplicate guidelines** - Reference shared docs instead
- **Create conflicting instructions** - Ensure files complement each other
- **Overload with too many rules** - Keep focused and relevant
- **Include secrets** - Never put credentials in instructions
- **Apply to read operations** - Instructions typically for creating/modifying
- **Forget to test** - Always verify instructions work as intended

---

## Settings-Based Instructions

For specialized scenarios, use VS Code settings:

### Available Settings

| Scenario            | Setting                                                             |
| ------------------- | ------------------------------------------------------------------- |
| **Code Review**     | `github.copilot.chat.reviewSelection.instructions`                  |
| **Commit Messages** | `github.copilot.chat.commitMessageGeneration.instructions`          |
| **PR Descriptions** | `github.copilot.chat.pullRequestDescriptionGeneration.instructions` |

### Configuration Format

```json
{
  "github.copilot.chat.reviewSelection.instructions": [
    { "text": "Check for security vulnerabilities" },
    { "file": "guidelines/review-checklist.md" }
  ],
  "github.copilot.chat.commitMessageGeneration.instructions": [
    { "text": "Follow conventional commits format" }
  ]
}
```

---

## Generate Instructions Automatically

VS Code can analyze your workspace and generate matching instructions:

1. **Open Chat view** → Click gear icon
2. **Select "Generate Chat Instructions"**
3. **Review generated file** - `.github/copilot-instructions.md`
4. **Edit as needed** - Refine generated content

---

## Sync User Instructions

Sync user-level instructions across devices:

1. **Enable Settings Sync** (if not already enabled)
2. **Run** `Settings Sync: Configure` (Cmd+Shift+P)
3. **Select** "Prompts and Instructions"

---

## Managing Instructions

### Edit Existing Instructions

**Via UI:**

1. Chat view → Configure Chat → Chat Instructions
2. Select instruction file to edit
3. Modify and save

**Via Command Palette:**

1. `Chat: Configure Instructions`
2. Select file from Quick Pick

### View Active Instructions

Check which instructions apply to current file:

1. Open file in editor
2. Check Chat view for applied instructions
3. Hover over instruction badge to see details

---

## AGENTS.md Files

For projects with multiple AI agents:

**Location**: Workspace root (or subfolders with experimental setting)

**Applies to**: All AI agents in workspace

**Enable/Disable**: `chat.useAgentsMdFile` setting

**Nested support (experimental)**: `chat.useNestedAgentsMdFiles` setting

```markdown
# AGENTS.md

## Instructions for All Agents

- Follow TypeScript best practices
- Use project conventions
- Reference documentation properly
```

---

## Current Instructions in This Directory

Your project can include instruction files like:

- **backend-api.instructions.md** - Backend development standards
- **frontend.instructions.md** - Frontend (React/Vue/etc.) guidelines
- **testing.instructions.md** - Testing standards across all services
- **documentation.instructions.md** - Technical documentation standards
- **workspace-context.instructions.md** - Project architecture and context awareness

---

## Related Resources

- [VS Code Custom Instructions Documentation](https://code.visualstudio.com/docs/copilot/customization/custom-instructions)
- [Custom Agents](.github/agents/) - Specialized AI personas
- [Prompt Files](.github/prompts/) - Reusable task prompts
- [Agent Skills](.github/skills/) - Specialized workflows
- [Workspace Context](../docs/workspace-context.md) - Project architecture overview
- [Community Examples](https://github.com/github/awesome-copilot)

---

## Questions?

- Review the [official Custom Instructions documentation](https://code.visualstudio.com/docs/copilot/customization/custom-instructions)
- Explore [community examples](https://github.com/github/awesome-copilot/tree/main)
- Ask in team discussions about project-specific instruction needs

**Remember:** Instructions are for coding standards and guidelines. For specialized AI personas, use [custom agents](.github/agents/). For reusable prompts, use [prompt files](.github/prompts/).
