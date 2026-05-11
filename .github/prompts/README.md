# Prompt Files Directory

## Overview

This directory contains **Prompt Files** for GitHub Copilot - reusable prompts for common development tasks in your project. Unlike custom instructions that apply automatically, prompt files are standalone prompts you run on-demand for specific tasks like generating code, performing reviews, or scaffolding components.

Prompt files enable you to create a library of standardized development workflows that can be invoked with a simple `/command` in chat.

---

## What Are Prompt Files?

Prompt files are Markdown files (`.prompt.md`) containing:

- **Task-specific prompts** - Pre-written instructions for common tasks
- **Tool specifications** - Define which tools are available for the prompt
- **Variable support** - Use placeholders for dynamic content
- **Custom agent references** - Run prompts with specific agents
- **Reusable instructions** - Reference instruction files to avoid duplication

### Prompt Files vs. Other Customizations

| Type                    | Purpose               | How to Use                   | Example                          |
| ----------------------- | --------------------- | ---------------------------- | -------------------------------- |
| **Prompt Files**        | Reusable task prompts | `/command` in chat           | `/create-form`, `/review-api`    |
| **Custom Instructions** | Coding standards      | Automatic based on file type | TypeScript rules, React patterns |
| **Custom Agents**       | AI personas           | Select agent in dropdown     | Plan agent, Review agent         |
| **Agent Skills**        | Specialized workflows | Auto-loaded when relevant    | Bug investigation, Deployment    |

---

## Why Use Prompt Files?

### 1. **Standardize Common Tasks**

Define consistent workflows for repetitive tasks:

- Generate React components with proper structure
- Create API endpoints following conventions
- Write comprehensive test suites
- Perform security reviews with specific checklist

### 2. **Reduce Manual Context**

Instead of typing the same instructions repeatedly:

❌ **Without prompt file:**

```
Create a React form component with Material-UI that includes name, email, phone fields,
validation using react-hook-form, proper TypeScript types, error handling, and follows
our project conventions...
```

✅ **With prompt file:**

```
/create-form name=UserRegistration
```

### 3. **Share Team Workflows**

Store prompts in workspace to share standardized tasks across your team.

---

## Prompt File Structure

### File Format

```markdown
---
name: command-name
description: Brief description of what this prompt does
argument-hint: Optional hint text for users (e.g., "formName=ComponentName")
agent: agent-name
model: Claude Sonnet 4
tools: ['tool1', 'tool2', 'tool3']
---

# Prompt Instructions

Your detailed prompt goes here...

## Task

[Describe what should be generated or accomplished]

## Requirements

- Requirement 1
- Requirement 2

## Output Format

[Specify expected output structure]

## Examples

### Input

[Example input]

### Output

[Example output]

## References

Use the guidelines from [backend instructions](../.github/instructions/backend-api.instructions.md).
```

---

## YAML Frontmatter Fields

### Header (Optional)

| Field           | Description                                                                            |
| --------------- | -------------------------------------------------------------------------------------- |
| `name`          | Command name shown after typing `/` in chat. Defaults to filename if not specified.    |
| `description`   | Short description of the prompt.                                                       |
| `argument-hint` | Hint text to guide users on arguments (e.g., `"componentName fieldList"`).             |
| `agent`         | Agent to use: `ask`, `edit`, `agent`, or custom agent name. Defaults to current agent. |
| `model`         | AI model to use (e.g., "Claude Sonnet 4"). Uses selected model if not specified.       |
| `tools`         | List of tool names available for this prompt. See [Tool Lists](#tool-lists).           |

---

## Variables in Prompt Files

Use variables to make prompts dynamic and flexible:

### Built-in Variables

| Variable                     | Description                     | Example                          |
| ---------------------------- | ------------------------------- | -------------------------------- |
| `${workspaceFolder}`         | Absolute path to workspace root | `/Users/dev/digital-signage`     |
| `${workspaceFolderBasename}` | Workspace folder name           | `digital-signage`                |
| `${file}`                    | Current file path               | `/Users/dev/project/src/App.tsx` |
| `${fileBasename}`            | Current file name               | `App.tsx`                        |
| `${fileDirname}`             | Current file directory          | `/Users/dev/project/src`         |
| `${fileBasenameNoExtension}` | Filename without extension      | `App`                            |
| `${selection}`               | Selected text in editor         | `function handleClick() {...}`   |
| `${selectedText}`            | Selected text (alias)           | `function handleClick() {...}`   |

### Input Variables

Capture user input from chat:

```markdown
Create a component named ${input:componentName:ComponentName}.
Add these fields: ${input:fields:name, email, phone}.
```

**Usage in chat:**

```
/create-form componentName=UserForm fields=username,email,password
```

**Syntax:**

- `${input:variableName}` - Required input variable
- `${input:variableName:defaultValue}` - Input variable with default

---

## Tool Lists

### Available Tools

Common tools for prompts:

- **Read-only**: `search`, `fetch`, `githubRepo`, `usages`, `grep`
- **Editing**: `edit`, `create`, `delete`, `replace`
- **Analysis**: `errors`, `diagnostics`, `symbols`
- **Execution**: `terminal`, `run`, `debug`

### Tool Priority

When both prompt and agent define tools:

1. **Tools in prompt file** (highest priority)
2. **Tools from referenced agent** in prompt
3. **Default tools** for selected agent

### Example

```yaml
---
tools: ['search', 'create', 'edit'] # Limit to these tools only
---
```

---

## Creating Prompt Files

### Using VS Code UI

1. **Open Chat view** → Click gear icon (Configure Chat)
2. **Select "Prompt Files"** → "New prompt file"
3. **Choose location**:
   - **Workspace** - `.github/prompts/` (shared with team)
   - **User profile** - Personal prompts across all workspaces
4. **Enter filename** - e.g., `create-form.prompt.md`
5. **Author prompt**:
   - Add YAML frontmatter (optional)
   - Write prompt instructions in body

### Using Command Palette

1. Press `Cmd+Shift+P`
2. Run `Chat: New Prompt File`
3. Follow prompts

### Manual Creation

1. Create file: `.github/prompts/your-prompt.prompt.md`
2. Add YAML frontmatter
3. Write prompt body

---

## Using Prompt Files

### In Chat View

Type `/` followed by prompt name:

```
/create-form
/review-api
/generate-tests
```

**With arguments:**

```
/create-form name=UserForm
/review-api endpoint=/api/users
```

### Via Command Palette

1. Press `Cmd+Shift+P`
2. Run `Chat: Run Prompt`
3. Select prompt from list

### From Editor

1. **Open prompt file** in editor
2. **Click play button** in title bar
3. **Choose**: Run in current chat or new session

---

## Example Prompt Files

### Example 1: Create React Form Component

**File**: `create-react-form.prompt.md`

````markdown
---
name: create-form
description: Generate a React form component with Material-UI and validation
argument-hint: 'formName=ComponentName fields=field1,field2'
agent: agent
tools: ['search', 'create', 'edit']
---

# Create React Form Component

Generate a complete React form component using Material-UI and react-hook-form.

## Requirements

1. **Component Name**: ${input:formName:UserForm}
2. **Fields**: ${input:fields:name, email, phone}
3. **Use Material-UI components**: TextField, Button, Typography
4. **Validation**: Use react-hook-form with Zod schema
5. **TypeScript**: Full type safety with proper interfaces
6. **Error Handling**: Display validation errors
7. **Submit Handler**: Console log form data (placeholder)

## File Structure

Create:

- `${workspaceFolder}/src/components/${input:formName}.tsx` - Component
- `${workspaceFolder}/src/components/${input:formName}.types.ts` - Types

## Component Template

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField, Button, Box } from '@mui/material';
import { z } from 'zod';

// Define schema, types, and component
```
````

## Follow Project Standards

Reference [frontend instructions](../.github/instructions/street-map.instructions.md) for:

- React patterns
- Material-UI usage
- State management
- Error handling

````

### Example 2: API Security Review

**File**: `review-api-security.prompt.md`

```markdown
---
name: review-api
description: Perform comprehensive security review of REST API endpoint
argument-hint: "endpoint=/api/resource method=GET"
agent: agent
tools: ['search', 'fetch', 'grep', 'errors']
---

# API Security Review

Perform a comprehensive security review of the specified API endpoint.

## Target

- **Endpoint**: ${input:endpoint:/api/users}
- **Method**: ${input:method:GET}
- **File**: ${file}

## Review Checklist

### 1. Authentication & Authorization
- [ ] Proper authentication required
- [ ] Role-based access control implemented
- [ ] Token validation correct
- [ ] Permission checks on sensitive operations

### 2. Input Validation
- [ ] All inputs validated
- [ ] SQL injection prevention (parameterized queries)
- [ ] XSS prevention (sanitization)
- [ ] Path traversal protection
- [ ] Size limits on uploads

### 3. Data Exposure
- [ ] No sensitive data in responses
- [ ] Proper field filtering
- [ ] No error stack traces to clients
- [ ] No internal paths revealed

### 4. Rate Limiting
- [ ] Rate limiting implemented
- [ ] DOS protection in place

### 5. CORS & Headers
- [ ] CORS properly configured
- [ ] Security headers present (CSP, X-Frame-Options)
- [ ] HTTPS enforced

## Output Format

For each issue found:
1. **Severity**: Critical | High | Medium | Low
2. **Description**: What's wrong
3. **Location**: File and line number
4. **Fix**: Specific code change needed

## References

Follow [backend security guidelines](../.github/instructions/backend-api.instructions.md).
Check against OWASP Top 10.
````

### Example 3: Generate Test Suite

**File**: `generate-tests.prompt.md`

````markdown
---
name: generate-tests
description: Create comprehensive test suite for a component or function
argument-hint: 'target=ComponentName'
agent: agent
tools: ['search', 'create']
---

# Generate Test Suite

Create a comprehensive test suite for the selected code.

## Target

- **File**: ${file}
- **Selected Code**:

```typescript
${selection}
```
````

## Test Coverage

Generate tests for:

1. **Happy Path** - Normal successful execution
2. **Edge Cases** - Boundary conditions, empty inputs, nulls
3. **Error Handling** - Invalid inputs, exceptions, failures
4. **Integration** - Interactions with dependencies

## Test Structure

```typescript
describe('${input:target:ComponentName}', () => {
  describe('Feature 1', () => {
    it('should handle normal case', () => {
      // Arrange
      // Act
      // Assert
    });

    it('should handle edge case', () => {});
    it('should handle error case', () => {});
  });
});
```

## Requirements

- Use Jest and Testing Library
- Mock external dependencies
- Achieve 100% line coverage for selected code
- Use descriptive test names
- Follow AAA pattern (Arrange-Act-Assert)

## Follow Project Standards

Reference [testing instructions](../.github/instructions/testing.instructions.md).

````

### Example 4: Create NestJS Endpoint

**File**: `create-nestjs-endpoint.prompt.md`

```markdown
---
name: create-endpoint
description: Generate NestJS REST API endpoint with service, controller, and DTOs
argument-hint: "resource=ResourceName"
agent: backend-developer
tools: ['search', 'create', 'edit']
---

# Create NestJS API Endpoint

Generate a complete NestJS REST API endpoint following project patterns.

## Resource

**Name**: ${input:resource:Place}

## Generate

1. **DTOs** (Data Transfer Objects)
   - `create-${input:resource}.dto.ts` - Create request
   - `update-${input:resource}.dto.ts` - Update request
   - `${input:resource}-response.dto.ts` - Response shape

2. **Entity**
   - `${input:resource}.entity.ts` - TypeORM entity with relations

3. **Service**
   - `${input:resource}.service.ts` - Business logic layer

4. **Controller**
   - `${input:resource}.controller.ts` - HTTP endpoints

## Endpoint Structure

````

GET /api/v1/${input:resource}      # List all
GET    /api/v1/${input:resource}/:id # Get one
POST /api/v1/${input:resource}      # Create
PATCH  /api/v1/${input:resource}/:id # Update
DELETE /api/v1/${input:resource}/:id # Delete

```

## Requirements

- Full TypeScript types
- DTOs with class-validator decorators
- Service with error handling (throw HttpExceptions)
- Controller with Swagger decorators
- TypeORM relations properly loaded
- Follow RESTful conventions

## Follow Project Standards

Reference [backend instructions](../.github/instructions/backend-api.instructions.md).
```

---

## Best Practices

### ✅ DO:

- **Clearly describe the task** - What should be generated or accomplished
- **Specify expected output** - Format, structure, file locations
- **Provide examples** - Show input and expected output
- **Use variables** - Make prompts flexible with `${input:var}`
- **Reference instructions** - Link to relevant instruction files
- **Use appropriate tools** - Limit to what's needed for the task
- **Test prompts thoroughly** - Verify they produce expected results
- **Add argument hints** - Help users understand required inputs

### ❌ DON'T:

- **Write vague prompts** - Be specific about requirements
- **Duplicate instructions** - Reference instruction files instead
- **Forget output format** - Always specify what you expect
- **Hardcode values** - Use variables for flexibility
- **Give all tools** - Restrict to necessary tools
- **Skip examples** - Examples clarify expectations
- **Ignore project conventions** - Reference appropriate instructions

---

## Managing Prompt Files

### Edit Existing Prompt

**Via UI:**

1. Chat view → Configure Chat → Prompt Files
2. Select prompt to edit
3. Modify and save

**Via Command Palette:**

1. `Chat: Configure Prompt Files`
2. Select from Quick Pick

### Test Prompts

**Quick iteration:**

1. Open prompt file in editor
2. Click play button (▶️) in title bar
3. Choose to run in current or new chat
4. Review output and refine prompt

### Show Prompts as Recommendations

Display prompts when starting new chat:

1. Open Settings (`Cmd+,`)
2. Search for `chat.promptFilesRecommendations`
3. Add prompt names to list

```json
{
  "chat.promptFilesRecommendations": [
    "create-form",
    "review-api",
    "generate-tests"
  ]
}
```

---

## Sync User Prompts

Sync user-level prompts across devices:

1. **Enable Settings Sync** (if not already)
2. **Run** `Settings Sync: Configure` (Cmd+Shift+P)
3. **Select** "Prompts and Instructions"

---

## Prompt File Locations

### Workspace Prompts

**Location**: `.github/prompts/` (default)

**Additional locations**: Configure with `chat.promptFilesLocations` setting

```json
{
  "chat.promptFilesLocations": [
    ".github/prompts",
    "docs/prompts",
    "scripts/ai-prompts"
  ]
}
```

### User Prompts

**Location**: VS Code profile folder

**Access across**: All workspaces

---

## Current Prompts in This Directory

Your project can include prompts like:

- `create-react-form.prompt.md` - Generate Material-UI form components
- `create-nestjs-endpoint.prompt.md` - Scaffold NestJS API endpoints
- `review-api-security.prompt.md` - Security review for APIs
- `generate-tests.prompt.md` - Create comprehensive test suites
- `create-migration.prompt.md` - Generate TypeORM migrations
- `refactor-component.prompt.md` - Refactor React components
- `document-api.prompt.md` - Generate API documentation

_Add prompt files as needed for common development tasks._

---

## Related Resources

- [VS Code Prompt Files Documentation](https://code.visualstudio.com/docs/copilot/customization/prompt-files)
- [Custom Instructions](.github/instructions/) - Coding standards and guidelines
- [Custom Agents](.github/agents/) - Specialized AI personas
- [Agent Skills](.github/skills/) - Specialized workflows
- [Chat Tools Documentation](https://code.visualstudio.com/docs/copilot/chat/chat-tools)
- [Community Examples](https://github.com/github/awesome-copilot)

---

## Questions?

- Review the [official Prompt Files documentation](https://code.visualstudio.com/docs/copilot/customization/prompt-files)
- Check [custom instructions](.github/instructions/) for coding standards
- Explore [community examples](https://github.com/github/awesome-copilot/tree/main)
- Ask in team discussions about project-specific prompt needs

**Remember:** Prompt files are for reusable task prompts. For coding standards, use [custom instructions](.github/instructions/). For AI personas, use [custom agents](.github/agents/).
