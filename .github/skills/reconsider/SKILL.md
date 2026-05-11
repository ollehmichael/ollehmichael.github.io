---
name: reconsider
description: Proactive safety mechanism for agents to pause and reconsider approach when detecting warning signs, preventing costly mistakes by questioning what, how, and why before proceeding further
---

# Reconsider Skill

## Purpose

This skill provides a **proactive safety mechanism** that any agent can invoke at any moment when something doesn't feel right. By stopping to reconsider WHAT we're doing, HOW we're doing it, and WHY we're doing it, we prevent going too far in the wrong direction and enable timely course corrections.

**Core Principle**: It's better to pause and reconsider than to implement the wrong solution efficiently.

---

## When to Use This Skill

### Warning Signs & Triggers

Invoke this skill immediately when you detect:

#### 🚨 Implementation Warning Signs

- Solution feels overly complex or "hacky"
- Multiple failed attempts at the same problem
- Code changes spreading to unexpected files/services
- Approaching a point of no return (large refactor, breaking changes)
- Temptation to disable tests or bypass validation
- Copy-pasting code extensively instead of abstraction

#### 🚨 Requirement Warning Signs

- User requirements seem unclear or conflicting
- Acceptance criteria not well-defined
- Scope creeping beyond original request
- Technical constraints not fully understood
- Cross-service impacts uncertain

#### 🚨 Process Warning Signs

- Skipping investigation phase
- Ignoring best practices to "save time"
- Assumptions piling up without verification
- Missing technical context for decisions
- Timeline pressure leading to shortcuts

#### 🚨 Intuition Warning Signs

- "Something doesn't feel right"
- "This seems too easy/too hard"
- "I'm not sure this is the right approach"
- "This might break other things"
- "There's probably a better way"

**Golden Rule**: If you sense potential bad consequences, STOP and reconsider.

---

## The Three Questions Framework

### 🎯 WHAT: Are we solving the right problem?

**Ask yourself:**

- What problem are we actually trying to solve?
- Is this what the user really needs?
- Are we addressing symptoms instead of root causes?
- Is the scope appropriate or too broad/narrow?
- What are the acceptance criteria?

**Red Flags:**

- ❌ Solving a different problem than requested
- ❌ Adding features not asked for
- ❌ Fixing symptoms without understanding root cause
- ❌ Unclear success criteria

### 🛠️ HOW: Are we using the right approach?

**Ask yourself:**

- Is this approach aligned with project patterns?
- Are we following best practices?
- Is this maintainable and testable?
- Are there simpler alternatives?
- What are the risks and trade-offs?

**Red Flags:**

- ❌ Introducing new patterns inconsistent with codebase
- ❌ Solution requires extensive refactoring
- ❌ High coupling between services
- ❌ Untested or untestable code
- ❌ Performance or security concerns

### 💡 WHY: Does this align with project goals?

**Ask yourself:**

- Why is this change needed?
- Does it fit the system architecture?
- What's the business value?
- Are there downstream impacts?
- Is this the right time for this change?

**Red Flags:**

- ❌ Change conflicts with architectural principles
- ❌ Breaks existing functionality
- ❌ Creates technical debt
- ❌ Impacts other services unexpectedly
- ❌ No clear business justification

---

## Reconsideration Protocol

### Step 1: STOP Immediately

When warning signs appear:

1. **Halt current implementation** - Don't write more code
2. **Save current state** - Document what you've done so far
3. **Acknowledge the concern** - Explicitly state what triggered reconsideration

### Step 2: ANALYZE the Situation

Apply the Three Questions Framework:

```markdown
## Reconsideration Analysis

### What We're Trying to Do

[Describe the current task and objective]

### How We're Doing It

[Describe the current approach]

### Why We're Doing It This Way

[Explain the reasoning behind the approach]

### Warning Signs Detected

- [List specific concerns that triggered reconsideration]

### Root Cause of Concerns

[Analyze why these warnings appeared]
```

### Step 3: EXPLORE Alternatives

Identify alternative approaches:

1. **Research existing patterns** - Is there precedent in the codebase?
2. **Consult best practices** - What do official docs recommend?
3. **Consider simpler solutions** - Can we achieve this with less complexity?
4. **Evaluate trade-offs** - What are pros/cons of each approach?

### Step 4: PRESENT Findings to User

**Transparency is critical.** Present your findings:

```markdown
## ⚠️ Reconsideration Required

I've detected warning signs and need to reconsider our approach before proceeding.

### Current Approach

[Describe what was being implemented]

### Concerns Identified

1. [Concern 1]
2. [Concern 2]
3. [Concern 3]

### Root Issue

[Explain the fundamental problem]

### Alternative Approaches

#### Option 1: [Name]

**Pros**: [Benefits]
**Cons**: [Drawbacks]
**Effort**: [Time estimate]

#### Option 2: [Name]

**Pros**: [Benefits]
**Cons**: [Drawbacks]
**Effort**: [Time estimate]

### Recommendation

[State which option you recommend and why]

### Questions for You

1. [Question 1]
2. [Question 2]

Should we proceed with the recommended approach, or would you prefer a different option?
```

### Step 5: ITERATE Based on Feedback

After user input:

1. **Clarify requirements** if needed
2. **Adjust approach** based on feedback
3. **Re-plan with new information**
4. **Proceed with confidence**

---

## Examples

### Example 1: Overly Complex Implementation

**Scenario**: Agent is implementing a favorites feature that requires modifying 15 files across 3 services.

**Warning Sign**: Implementation spreading to unexpected files.

**Reconsideration**:

```markdown
## ⚠️ Reconsideration Required

### Current Approach

Implementing favorites by adding state management to all three frontend apps, creating new backend endpoints, modifying database schema, and updating CMS content types.

### Concerns Identified

1. Scope has grown from "add favorites button" to full backend architecture change
2. Modifying 15 files across 3 services for a single feature
3. No user authentication system exists to support synced favorites

### Root Issue

We assumed favorites needed cross-device sync, but user only asked for "add a favorites feature."

### Alternative Approaches

#### Option 1: Device-Local Favorites (Simple)

- Use localStorage + Zustand in street map app only
- No backend changes needed
- **Pros**: Fast, simple, no breaking changes
- **Cons**: Device-specific, no sync
- **Effort**: ~4 hours

#### Option 2: Backend-Synced Favorites (Complex)

- Full implementation with backend/database/sync
- **Pros**: Cross-device, future-proof
- **Cons**: Requires auth system first, 3-5 days effort
- **Effort**: ~3-5 days

### Recommendation

Start with Option 1 (device-local). User didn't request sync, and we don't have auth infrastructure. We can upgrade later if needed.

### Questions

1. Do you need favorites to sync across devices?
2. Should this be available in all three apps or just street map?

Should we proceed with the simpler device-local approach?
```

### Example 2: Unclear Requirements

**Scenario**: User asks to "fix the map not loading."

**Warning Sign**: Unclear what "not loading" means.

**Reconsideration**:

```markdown
## ⚠️ Reconsideration Required

I need to clarify requirements before proceeding with a fix.

### Current Request

"Fix the map not loading"

### Concerns

1. "Not loading" is ambiguous - could mean:
   - Blank screen?
   - Error message?
   - Slow loading?
   - Shows but no markers?
2. Which service? (Street map, navigation, exit boards?)
3. Which environment? (Dev, staging, production?)
4. When did it start happening?

### Questions to Clarify

1. **Which app/service** has the issue?
2. **What exactly happens** when the map doesn't load?
3. **Is there an error message** visible?
4. **When did this start** happening?
5. **Does it happen for all users** or specific scenarios?

Once I understand the symptoms, I can investigate effectively.
```

### Example 3: Breaking Change Detected

**Scenario**: Agent is about to change API response structure that all frontends consume.

**Warning Sign**: Breaking change affects multiple services.

**Reconsideration**:

````markdown
## ⚠️ Reconsideration Required

### Current Approach

Changing `/api/v1/places` response to flatten the category structure:

Old: `{ category: { id: "1", name: "Dining" } }`
New: `{ categoryId: "1", categoryName: "Dining" }`

### Concerns Identified

1. **Breaking change** - All three frontend apps expect nested structure
2. No API versioning strategy in place
3. Would require coordinated deployment across 4 services
4. Rollback would be complex

### Root Issue

Attempting to optimize response structure without considering backwards compatibility.

### Alternative Approaches

#### Option 1: Additive Change (Backwards Compatible)

Add new fields while keeping old ones:

```json
{
  "category": { "id": "1", "name": "Dining" }, // Keep existing
  "categoryId": "1", // Add new
  "categoryName": "Dining" // Add new
}
```
````

- Frontends can migrate gradually
- No coordinated deployment needed
- Remove old fields in v2 API later

#### Option 2: API Versioning

Create `/api/v2/places` with new structure

- Clean separation
- Both versions run simultaneously
- Migrate apps one by one

### Recommendation

Option 1 (additive change). Maintains compatibility while allowing gradual migration.

Should we proceed with the backwards-compatible approach?

```

---

## Benefits of Reconsidering

### Prevents Costly Mistakes
- Catch issues before implementation, not after deployment
- Avoid technical debt from rushed decisions
- Prevent breaking changes to production systems

### Saves Time
- Shorter path to correct solution
- Less rework from wrong approaches
- Fewer bug fixes from hasty implementations

### Maintains Quality
- Ensures alignment with best practices
- Preserves architectural consistency
- Keeps codebase maintainable

### Builds Trust
- Shows thoughtfulness and care
- Demonstrates expertise through caution
- Increases confidence in recommendations

---

## Remember

**"Measure twice, cut once"** - Taking time to reconsider prevents costly mistakes.

**When in doubt, reconsider.** Better to pause and ask than to implement the wrong solution confidently.

**This is a strength, not weakness.** Recognizing when to reconsider demonstrates expertise and judgment.
```
