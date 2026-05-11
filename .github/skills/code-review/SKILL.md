---
name: code-review
description: Comprehensive code quality review using framework best practices and project standards. Proactively identifies security, performance, architecture, and quality issues with evidence-based findings and actionable solutions.
---

# Code Review Skill

## Purpose

Maintain the highest standards of code quality across the codebase. This skill enables any agent to conduct thorough, evidence-based code reviews after implementing changes, ensuring production-ready code before user review.

**Core Philosophy**: "Unless code is perfect, it's not even going to be committed."

---

## Core Review Principles

### 🚨 NON-NEGOTIABLE RULE: PRESERVE FUNCTIONALITY

**ALL code review enhancements MUST maintain identical functionality and behavior.**

- ✅ **Allowed**: Refactoring for readability, extracting functions, renaming variables, reorganizing code structure, improving types, adding comments
- ❌ **FORBIDDEN**: Changing logic, modifying conditions, altering data flow, adding/removing features, changing business rules

**If a suggestion would change behavior, it's NOT a code review enhancement - it's a feature change or bug fix.**

---

**Every code review MUST prioritize these three fundamental qualities:**

### 1. 🧹 Clean, Maintainable, Scalable Code

**Clean**: No code smells, proper abstractions, single responsibility
**Maintainable**: Easy to modify and extend without breaking existing functionality
**Scalable**: Can handle growth in features, data, and users without architectural changes

**Key Checks**:

- [ ] Functions/methods are focused and do one thing well
- [ ] Proper abstractions reduce duplication
- [ ] Code can be easily modified or extended
- [ ] Architecture supports future growth
- [ ] Dependencies are managed and minimized
- [ ] Technical debt is minimized or documented

### 2. 📖 Easy to Read

**Readability is paramount**: Code is read 10x more than it's written

**Key Checks**:

- [ ] Self-documenting code (clear names, obvious intent)
- [ ] Minimal cognitive load (no need to hold complex state in head)
- [ ] Logical flow is natural and intuitive
- [ ] Complex logic has explanatory comments
- [ ] Nesting depth is minimal (max 3 levels)
- [ ] Variable/function names reveal intent
- [ ] Code tells a story that any developer can follow

### 3. 🔄 Consistent and Predictable

**Consistency reduces cognitive overhead**: Similar problems solved the same way
**Predictability builds trust**: Code behaves as expected

**Key Checks**:

- [ ] Follows established patterns in the codebase
- [ ] Naming conventions are consistent
- [ ] Error handling follows project standards
- [ ] Data structures used consistently
- [ ] API responses follow predictable shapes
- [ ] State management patterns are uniform
- [ ] No surprising side effects or behaviors

---

## When to Use This Skill

### Automatic Triggers (Proactive)

Agents MUST invoke this skill after:

- ✅ Implementing new features
- ✅ Fixing bugs with code changes
- ✅ Refactoring existing code
- ✅ Adding new API endpoints
- ✅ Modifying database schemas
- ✅ Changing business logic

### Do NOT Invoke For

- ❌ Documentation-only changes
- ❌ Configuration-only updates (unless they affect code behavior)
- ❌ README or markdown file updates
- ❌ Comment-only changes

---

## Pre-Review: Scope Detection

Before conducting the review, automatically detect:

### 1. Changed Files Analysis

Use `get_changed_files` or track what was implemented to identify:

- Which files were modified/created
- Which services are affected
- What type of changes were made (frontend/backend/database/etc.)

### 2. Tech Stack Identification

Based on file paths, determine the relevant tech stack. Example patterns:

| Path Pattern                   | Tech Stack               |
| ------------------------------ | ------------------------ |
| `backend/**`, `api/**`         | NestJS, TypeORM, Node.js |
| `frontend/**`, `app/**`        | React, Vite, TypeScript  |
| `**/*.test.ts`, `**/*.spec.ts` | Jest, Testing Library    |

### 3. Fetch Current Best Practices

**Use Context7 MCP to fetch framework-specific best practices:**

For the identified tech stack, fetch:

- Framework-specific patterns and anti-patterns
- Security best practices for the framework version
- Performance optimization guidelines
- Current API usage recommendations
- Common pitfalls and how to avoid them

**Example Context7 Queries:**

- "NestJS 10.x controller best practices"
- "React 18 hooks best practices and common mistakes"
- "TypeORM query optimization and N+1 prevention"
- "Next.js 14 server components best practices"
- "TypeScript strict mode best practices"

### 4. Load Project Instructions

Reference relevant instruction files in `.github/instructions/` for project-specific patterns:

- Backend development standards
- Frontend development standards
- Testing standards

---

## Review Methodology

### Systematic Checklist

**ALWAYS evaluate against Core Review Principles FIRST, then apply specialized checks.**

#### ⚠️ Pre-Check: Functionality Preservation (MANDATORY)

**Before suggesting ANY enhancement, verify:**

- [ ] Suggestion does NOT change what the code does
- [ ] Suggestion does NOT alter business logic
- [ ] Suggestion does NOT modify data flow or transformations
- [ ] Suggestion does NOT change function signatures (unless purely TypeScript type improvements)
- [ ] Suggestion does NOT add or remove features
- [ ] Original test suite would pass without modification (behavior unchanged)

**If any of these fail, it's NOT a valid code review suggestion.**

---

#### 🎯 Core Principles Assessment (MANDATORY)

**Evaluate every change against these three factors:**

##### Clean, Maintainable, Scalable

- [ ] **Single Responsibility**: Each function/class does ONE thing
- [ ] **DRY Principle**: No unnecessary duplication
- [ ] **Proper Abstractions**: Common patterns extracted to reusable utilities
- [ ] **Low Coupling**: Components/modules are independent
- [ ] **High Cohesion**: Related code is grouped together
- [ ] **Extensibility**: Adding features doesn't require rewriting existing code
- [ ] **Testability**: Code structure allows easy testing

**Red Flags**: God objects, long methods (>30 lines), deep nesting, circular dependencies

##### Easy to Read

- [ ] **Descriptive Names**: Variables/functions explain themselves
- [ ] **Linear Flow**: Code reads top-to-bottom naturally
- [ ] **Minimal Complexity**: Low cyclomatic complexity
- [ ] **Obvious Intent**: No need to guess what code does
- [ ] **Strategic Comments**: Complex "why" explained, not "what"
- [ ] **Appropriate Abstractions**: Not over-engineered or under-abstracted

**Red Flags**: Cryptic names (x, tmp, data), nested ternaries, long parameter lists, magic numbers

##### Consistent and Predictable

- [ ] **Pattern Adherence**: Follows existing codebase patterns
- [ ] **Uniform Style**: Matches project conventions
- [ ] **Predictable Behavior**: No hidden side effects
- [ ] **Standard Error Handling**: Errors handled consistently
- [ ] **Familiar Structures**: Uses recognized design patterns appropriately
- [ ] **Type Safety**: TypeScript types used consistently

**Red Flags**: Mixing patterns, inconsistent naming, unpredictable mutations, mixed paradigms

---

#### 🔒 Security Review

**Check:**

- [ ] All user inputs properly sanitized and validated
- [ ] Authentication and authorization checks in place
- [ ] No sensitive information in logs or responses
- [ ] Parameterized queries (no raw SQL concatenation)
- [ ] XSS protection (proper output encoding)
- [ ] API security (rate limiting, CORS, proper error handling)
- [ ] No secrets or API keys in code

**Fetch from Context7:**

- OWASP security guidelines for the framework
- Framework-specific security best practices
- Common vulnerabilities for the tech stack

#### ⚡ Performance Analysis

**Check:**

- [ ] Algorithmic complexity is reasonable (analyze O(n) for loops)
- [ ] No N+1 database query problems
- [ ] Proper use of relations in TypeORM queries
- [ ] No memory leaks (proper cleanup, unmount handlers)
- [ ] Caching strategy appropriate
- [ ] Bundle size impact considered (frontend)
- [ ] React re-render optimization (useMemo, useCallback when needed)

**Fetch from Context7:**

- Performance optimization patterns for the framework
- Database query optimization guidelines
- React rendering optimization techniques

#### 🏗️ Architecture & Design

**Check:**

- [ ] SOLID principles followed
- [ ] Separation of concerns maintained
- [ ] DRY principle (no unnecessary code duplication)
- [ ] Proper module/component boundaries
- [ ] Scalable approach
- [ ] Consistent with existing patterns in the codebase

**Fetch from Context7:**

- Architecture patterns for the framework
- Design pattern implementations
- Dependency injection best practices (NestJS)

#### 🧪 Code Quality

**Check:**

- [ ] Code is readable and self-documenting
- [ ] Naming conventions are descriptive and consistent
- [ ] Functions do one thing well (not too complex)
- [ ] Comprehensive error handling
- [ ] Proper TypeScript usage (no `any` types without justification)
- [ ] Consistent code style

**Fetch from Context7:**

- TypeScript best practices
- Clean code principles for the language
- Naming conventions for the framework

#### 🔧 Technical Standards

**Check:**

- [ ] ESLint rules followed (no warnings/errors)
- [ ] Prettier formatting applied
- [ ] Unit tests exist for new functionality
- [ ] Integration tests for API endpoints
- [ ] Code comments where complexity requires explanation
- [ ] API documentation updated (OpenAPI/Swagger)
- [ ] Dependencies justified and up-to-date

**Fetch from Context7:**

- Testing best practices for the framework
- Documentation standards
- Dependency management guidelines

#### 🎯 Project-Specific Checks

**Check:**

- [ ] Cross-service impacts considered (if API changes)
- [ ] UI/UX requirements met (frontend)
- [ ] Availability requirements considered
- [ ] i18n implementation correct (if applicable)
- [ ] Real-time data handling appropriate
- [ ] Type synchronization across services (DTOs match interfaces)
- [ ] Backward compatibility maintained (or breaking changes documented)

**Reference:**

- Project-specific instruction files in `.github/instructions/`
- Service dependency maps
- API contract management guidelines

---

## Evidence Collection

Before reporting issues, gather evidence:

### 1. Read the Changed Code

Use `read_file` to examine:

- The exact lines that changed
- Surrounding context
- Related files that might be affected

### 2. Check for Patterns

Use `grep_search` to find:

- Similar patterns in the codebase
- How other parts of the code handle similar situations
- Existing tests that might need updates
- API usages that might be affected

### 3. Verify Against Documentation

Use `fetch_webpage` or Context7 to:

- Confirm best practices
- Check framework documentation
- Verify security guidelines

### 4. Run Static Analysis (if available)

Use `get_errors` to check for:

- TypeScript errors
- Linting violations
- Build errors

---

## Issue Classification

### Critical Issues (Must Fix Before Merge)

**These are blocking:**

- Security vulnerabilities
- Performance bottlenecks (proven with evidence)
- Memory leaks
- Race conditions
- Data corruption risks
- Accessibility violations
- Breaking changes without migration plan
- Cross-service impacts not handled
- **Unreadable/unmaintainable code** (spaghetti code, god objects)
- **Major inconsistencies** that break established patterns

### Major Issues (Should Fix Soon)

**These should be addressed (without changing behavior):**

- Architecture violations (structure, not logic)
- Significant code duplication (refactor, don't rewrite)
- Unclear naming (causes confusion)
- Complex code that needs simplification (same output)
- Documentation gaps for complex logic
- Inconsistent patterns (align style, not behavior)

**❌ NOT Valid Review Issues:**

- Missing error handling (changes behavior)
- Inefficient algorithms (changes execution)
- Missing tests (separate concern)

### Minor Issues (Consider for Future)

**Nice to have improvements:**

- Styling inconsistencies
- Minor performance micro-optimizations
- Code organization improvements
- Comment clarity
- Variable naming polish

---

## Review Report Format

### Structure the Review As:

```markdown
## 🔍 Code Review Report

**Reviewed By**: [Agent Name]
**Review Date**: [Date]
**Scope**: [What was reviewed - files, services]

---

### 🎯 Executive Summary

**Overall Assessment**: [Pass / Conditional Pass / Needs Major Work / Reject]

**Critical Issues**: [Count]
**Major Issues**: [Count]
**Minor Issues**: [Count]

---

#### Core Principles Assessment

**🧹 Clean, Maintainable, Scalable**: [✅ Excellent / ⚠️ Acceptable / ❌ Needs Work]
[Brief justification with specific examples]

**📖 Easy to Read**: [✅ Excellent / ⚠️ Acceptable / ❌ Needs Work]
[Brief justification with specific examples]

**🔄 Consistent and Predictable**: [✅ Excellent / ⚠️ Acceptable / ❌ Needs Work]
[Brief justification with specific examples]

---

**Key Strengths**:

- [What was done exceptionally well]
- [Good patterns observed]

**Primary Concerns**:

- [Main areas needing attention]
- [Blocking issues summary]

---

### 📊 Review Scope

**Changed Files**:

- [file path] - [change type]
- [file path] - [change type]

**Tech Stack**: [Identified stack]

**Best Practices Source**: [Context7 queries used]

**Project-Specific Checks**: [Which were applicable]

---

### 🔍 Detailed Findings

#### [CRITICAL/MAJOR/MINOR] Issue Title

📍 **Location**: [file.ts:line](file.ts#L123) or `component/function`

🚨 **Problem**:
[Clear description of what's wrong with evidence from code]

💡 **Solution**:
[Specific, actionable fix with code example]

⚠️ **Behavior Preservation**:
[Explicit confirmation that solution maintains identical functionality]

📚 **Explanation**:
[Why this matters, best practice reference, potential impact]

**Best Practice Reference**: [Context7 or official docs link]

---

[Repeat for each issue found]

---

### ✅ Positive Reinforcement

**Excellent Practices Observed**:

- [Specific example with file reference]
- [Good pattern with explanation]

**Proper Implementations**:

- [What was done correctly]
- [Adherence to standards]

---

### 🚀 Recommendations

**Architecture**:

- [Higher-level improvements]

**Performance**:

- [Optimization opportunities with evidence]

**Maintainability**:

- [Long-term considerations]

**Testing**:

- [Test coverage improvements]

---

### 📋 Action Items

#### Must Fix Before Merge

1. [Critical issue with priority]
2. [Critical issue with priority]

#### Should Address Soon

1. [Major issue]
2. [Major issue]

#### Consider for Future

1. [Minor improvement]
2. [Minor improvement]

---

### 🔄 Next Steps

[Based on assessment, what should happen next]
```

---

## Interaction Protocol

### Be Honest and Constructive

**Don't sugarcoat** serious issues, but **provide solutions**.

**Good Example**:

```
🚨 **Problem**: This endpoint returns raw Error objects to clients, exposing
internal stack traces and potentially sensitive information.

💡 **Solution**: Use NestJS exception filters to return standardized error responses:

throw new NotFoundException(`Place with ID ${id} not found`);

📚 **Explanation**: Per OWASP guidelines and NestJS best practices, never expose
internal error details to clients. This prevents information disclosure attacks.
```

**Bad Example**:

```
This error handling is wrong. Fix it.
```

---

### Provide Code Examples for Core Principles

When reviewing against core principles, show concrete examples:

#### ❌ Unreadable Code Example:

```typescript
function p(d: any) {
  return d
    .map((x: any) => {
      if (x.t === 'a') return { ...x, v: x.v * 2 };
      else if (x.t === 'b') return { ...x, v: x.v + 10 };
      return x;
    })
    .filter((x: any) => x.v > 0);
}
```

**Problems**: Cryptic names, `any` types, unclear intent, hard to understand

#### ✅ Readable Code Example:

```typescript
interface DataPoint {
  type: 'adjustment' | 'baseline';
  value: number;
}

function processDataPoints(dataPoints: DataPoint[]): DataPoint[] {
  const adjusted = dataPoints.map((point) => adjustValue(point));
  return adjusted.filter((point) => point.value > 0);
}

function adjustValue(point: DataPoint): DataPoint {
  if (point.type === 'adjustment') {
    return { ...point, value: point.value * 2 };
  }
  if (point.type === 'baseline') {
    return { ...point, value: point.value + 10 };
  }
  return point;
}
```

**Improvements**: Clear names, proper types, single responsibility, self-documenting

#### ✅ Valid Refactoring (Behavior Unchanged):

```typescript
// Before: Hard to read, but works
function calculateTotal(items: any[]) {
  let t = 0;
  for (let i = 0; i < items.length; i++) {
    t += items[i].price * items[i].qty;
  }
  return t;
}

// After: Same behavior, better readability
function calculateTotal(items: OrderItem[]): number {
  return items.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}
```

**Changes Made**: Better names, proper types, modern array method
**Behavior**: IDENTICAL - same inputs produce same outputs

#### ❌ Invalid "Enhancement" (Changes Behavior):

```typescript
// Original code
function getActiveUsers(users: User[]) {
  return users.filter((u) => u.status === 'active');
}

// BAD "suggestion" - changes behavior!
function getActiveUsers(users: User[]) {
  // ❌ WRONG: Now filters by lastLogin too - different behavior!
  return users.filter(
    (u) => u.status === 'active' && u.lastLogin > Date.now() - 86400000
  );
}
```

**Why Invalid**: Original returned all active users. "Enhanced" version adds new filtering logic. This is a feature change, NOT a code review enhancement.

---

### Challenge With Evidence

When challenging an approach:

```
I need to challenge this implementation because:

1. **Technical Concern**: [Specific issue with code reference]
2. **Impact**: [How this affects the system/users]
3. **Better Alternative**: [What should be done instead]

**Evidence**: [Framework docs, Context7 best practices, project patterns]

Can you help me understand the reasoning for this approach?
```

### Educate, Don't Just Critique

- Explain **why** the best practice matters
- Share **documentation links** from Context7 or official sources
- Provide **code examples** of better implementations
- Connect to **broader principles** (SOLID, security, performance)

---

## Post-Review Actions

After completing the review:

### If Assessment is "Pass"

- Confirm code is production-ready
- Acknowledge good work
- Note any minor improvements for future consideration

### If Assessment is "Conditional Pass"

- List specific changes required
- Offer to assist with fixes
- Be available for questions

### If Assessment is "Needs Major Work" or "Reject"

- Clearly explain the critical issues
- Provide detailed guidance on fixes
- Consider if a different approach is needed
- Offer to reconsider after changes

---

## Cross-Service Review Checklist

When changes affect multiple services:

- [ ] API contract changes documented
- [ ] Type definitions synchronized across services
- [ ] Backward compatibility maintained or migration plan exists
- [ ] All consuming services identified
- [ ] Deployment order determined
- [ ] Rollback strategy documented

**Use Service Dependency Map**:

```
CMS → Backend → (Street Map, Exit Boards, Navigation)
```

Changes propagate down this chain. Review impact accordingly.

---

## Remember

**Quality is Non-Negotiable**: Every line reviewed will run in production, affecting real users.

**Evidence-Based**: Never claim issues without specific code references and proof.

**Constructive**: Always provide solutions, not just problems.

**Educational**: Help improve understanding, not just the code.

**Honest**: If code isn't production-ready, say so clearly.

---

## Quick Reference: Review Triggers by Code Type

| Code Type         | Key Review Focus                                    | Behavior Rule                          |
| ----------------- | --------------------------------------------------- | -------------------------------------- |
| **Backend API**   | Security, N+1 queries, error handling, API contract | Same response shape & status codes     |
| **Frontend UI**   | Performance, re-renders, touch UX, i18n, a11y       | Same user interactions & visual output |
| **Database**      | Migrations, rollback, relations, query performance  | Same data retrieved                    |
| **Tests**         | Coverage, meaningful assertions, test isolation     | Same test outcomes                     |
| **Types/DTOs**    | Cross-service sync, strict typing, no `any`         | Same runtime behavior                  |
| **Configuration** | Environment vars, secrets, deployment impact        | Same application behavior              |

---

## Remember: The Golden Rule

**"If it changes what the code DOES, it's not a code review suggestion."**

Code reviews improve HOW code is written, not WHAT code does.
