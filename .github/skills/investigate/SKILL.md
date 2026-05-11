---
name: investigate
description: Proactively investigates issues across the codebase. Traces data flow, identifies root causes, and documents findings with evidence.
---

# Investigation Skill

## Purpose

Guide systematic debugging across multi-service or complex architectures. This skill ensures investigations are thorough, evidence-based, and well-documented.

---

## Core Principles

**Before claiming to understand an issue, you MUST:**

- Provide evidence from code, logs, or documentation
- Never assume, fabricate, or mislead
- Say "I'm not sure" or "I couldn't find" when appropriate
- Ask for clarification when the request is ambiguous
- Never say "I see the issue clearly" without conclusive proof

---

## Phase 1: Gather Requirements

Before investigating, collect from the user:

| Question                          | Purpose                   |
| --------------------------------- | ------------------------- |
| What is the expected behavior?    | Establishes the goal      |
| What is the actual behavior?      | Defines the gap           |
| When did it start?                | Narrows the scope         |
| Is it consistent or intermittent? | Helps identify cause type |
| Which environment?                | Determines where to look  |
| Any error messages?               | Direct clues              |

**If any of these are unclear, ask for clarification before proceeding.**

---

## 🔴 CRITICAL: File Path Accuracy Protocol

**NEVER guess, normalize, or fabricate file paths. ALL paths MUST be exact tool outputs.**

### Mandatory Rules

1. **ALWAYS use `file_search` or `grep_search` to locate files** - never guess paths based on naming conventions
2. **Copy EXACT paths from tool output** - never normalize, rename, or fabricate
3. **Verify paths exist** before including in investigation reports
4. **Use absolute paths when possible** for clarity and accuracy

### Why This Matters

❌ **Wrong**: Reporting `src/components/SomeComponent/index.tsx` because you assumed a component-per-folder pattern

✅ **Correct**: Using `src/components/some-component/some-component.tsx` from actual `grep_search` output

### Required Workflow

```
1. Identify the code area you need to investigate
   ↓
2. Use grep_search or file_search to find the file
   ↓
3. Copy the EXACT path from tool output
   ↓
4. Use that exact path in read_file or other tools
   ↓
5. Report that EXACT path in your findings
```

### Examples

**✅ CORRECT APPROACH:**

```
User: "The map component has a rendering issue"

Agent:
1. grep_search for "MapComponent" or "map component"
2. Tool returns: src/components/map-component/map-component.tsx
3. Use THAT EXACT PATH in report

Report:
### Affected File(s)
- src/components/map-component/map-component.tsx - Line 92, map initialization logic
```

**❌ WRONG APPROACH:**

```
User: "The map component has a rendering issue"

Agent:
1. Assumes React components follow /ComponentName/index.tsx pattern
2. Reports: src/components/MapComponent/index.tsx
3. Path doesn't exist, user cannot find the file

Report:
### Affected File(s)
- src/components/MapComponent/index.tsx - WRONG PATH!
```

### Path Verification Checklist

Before including any file path in a report:

- [ ] Path came from a tool output (grep_search, file_search, read_file, etc.)
- [ ] Path was NOT inferred from naming conventions
- [ ] Path was NOT normalized or "cleaned up" for consistency
- [ ] If unsure, ran file_search to verify path exists

---

## Phase 2: Identify Affected Services

Use this decision tree to locate the issue:

```
Is the UI rendering incorrectly?
├── Yes → Check Frontend App (Street Map, Exit Boards, Navigation)
│   └── Is the API returning correct data?
│       ├── Yes → Frontend bug (component, state, styling)
│       └── No → Continue to backend
└── No → Check Backend/CMS
    └── Is the database data correct?
        ├── Yes → Backend logic bug (service, controller)
        └── No → Data issue (CMS, migration, sync)
```

### Service Locations

Identify your project's service locations. Example structure:

| Service     | Directory   | Tech Stack      |
| ----------- | ----------- | --------------- |
| Backend API | `backend/`  | NestJS, TypeORM |
| Frontend    | `frontend/` | React, Vite     |
| Admin Panel | `admin/`    | React, Vite     |
| CMS         | `cms/`      | Strapi/Headless |

---

## Phase 3: Trace Data Flow

Follow data through the system layer by layer:

```
┌─────────────────────────────────────────────────────────────┐
│                        DATA FLOW                            │
├─────────────────────────────────────────────────────────────┤
│   1. CMS/Database                                           │
│      ↓ Check: Is data in database?                          │
│                                                             │
│   2. Backend Service                                        │
│      ↓ Check: Does service query return data?               │
│                                                             │
│   3. Backend Controller                                     │
│      ↓ Check: Does API endpoint return data?                │
│                                                             │
│   4. Network/CORS                                           │
│      ↓ Check: Does request reach frontend?                  │
│                                                             │
│   5. Frontend State                                         │
│      ↓ Check: Is data in component state?                   │
│                                                             │
│   6. UI Render                                              │
│      Check: Is data displayed correctly?                    │
└─────────────────────────────────────────────────────────────┘
```

**At each layer, document:**

- What you checked
- What you found (with evidence)
- Whether data is correct at that point

---

## Phase 4: Deep Investigation

### 4.1 Read the Relevant Code

Read each line thoroughly. Focus on:

- Controllers/routes handling the affected endpoint
- Services with business logic
- Database queries and relations
- Frontend components consuming the data
- Type definitions on both sides

### 4.2 Verify with Official Documentation

When analyzing framework behavior:

- Check NestJS docs for backend patterns
- Check React/Next.js docs for frontend patterns
- Check TypeORM docs for query behavior
- Use `fetch_webpage` to get current documentation when needed

### 4.3 Verify with Live Systems (when applicable)

- Use Azure CLI to check deployment state
- Check environment variables in Azure portal
- Query the database directly if needed
- Check API responses with curl or Postman

### 4.4 Cross-Check Your Analysis

Before concluding:

- [ ] Does the code behavior match what I'm claiming?
- [ ] Have I found the specific line(s) causing the issue?
- [ ] Can I explain WHY it behaves this way?
- [ ] Have I checked if this is intentional behavior?

---

## Phase 5: Common Issue Patterns

### Backend Issues

| Symptom              | Likely Cause              | Where to Check             |
| -------------------- | ------------------------- | -------------------------- |
| 404 on valid ID      | Missing relation in query | Service `findOne` method   |
| Empty array returned | Filter too restrictive    | `where` clause in query    |
| 500 error            | Unhandled exception       | Controller try-catch, logs |
| CORS error           | Missing origin            | `main.ts` CORS config      |

### Frontend Issues

| Symptom                 | Likely Cause                   | Where to Check       |
| ----------------------- | ------------------------------ | -------------------- |
| Component not updating  | Missing useEffect dependency   | Hook dependencies    |
| Stale data              | Closure over old state         | State update pattern |
| Infinite re-renders     | Effect triggers own dependency | useEffect logic      |
| Translation key showing | Missing i18n key               | Translation files    |

### Cross-Service Issues

| Symptom                     | Likely Cause       | Where to Check               |
| --------------------------- | ------------------ | ---------------------------- |
| Type mismatch errors        | API contract drift | DTO vs interface definitions |
| Works in dev, fails in prod | Environment config | `.env` files, Azure config   |
| Partial data loading        | Missing relations  | Backend query relations      |

---

## Phase 6: Document Findings

Present findings in this format:

```markdown
## Investigation Report

**Issue**: [Brief description]

**Environment**: [dev/staging/production]

### Symptoms

- [What was observed]
- [Error messages if any]

### Investigation Steps

1. [What I checked first and what I found]
2. [What I checked next and what I found]
3. [Continue until root cause identified]

### Root Cause

[Technical explanation with code references]

**Evidence:**

- [File path and line number]
- [Code snippet showing the issue]
- [Log output or error message]

### Affected Service(s)

- [ ] Backend
- [ ] Street Map
- [ ] Exit Boards
- [ ] Navigation
- [ ] CMS

### Affected File(s)

[EXACT PATH from tool output] - [What needs to change]

**CRITICAL**: Use EXACT paths from grep_search/file_search output. Never guess or normalize paths.

Example:

- src/components/map-component/map-component.tsx - Line 92, map initialization needs error handling

### Suggested Fix

[How to resolve the issue]

### Open Questions

[Anything still unclear that needs user input]
```

---

## Investigation Checklist

Before concluding an investigation:

- [ ] Gathered all symptoms from user
- [ ] Identified which service(s) are affected
- [ ] Traced data flow through relevant layers
- [ ] Read the actual code (not assumed behavior)
- [ ] Found specific lines causing the issue
- [ ] Verified analysis against documentation when needed
- [ ] Documented findings with evidence
- [ ] Asked follow-up questions if anything unclear

---

## When to Escalate

If investigation takes more than reasonable time without progress:

1. **Document what you've checked** - prevents duplicate work
2. **Identify what's blocking** - missing access, unclear requirements, etc.
3. **Ask for help** - present documentation of investigation so far
4. **Be honest** - say "I couldn't determine the root cause" if that's true
