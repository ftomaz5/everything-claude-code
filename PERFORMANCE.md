# Performance Optimization Guide

This guide helps you get the most out of Everything Claude Code while keeping your context window efficient.

## Context Window Management

### The Problem
Claude's 200k context window shrinks significantly with enabled MCPs:
- **Without MCPs**: ~180k available tokens
- **With 10 MCPs enabled**: ~80-100k available tokens
- **With 30+ MCPs enabled**: ~40-60k available tokens

### Solutions

#### 1. Selective MCP Enablement
```json
{
  "enabledMcpServers": {
    "github": true,
    "supabase": true,
    "vercel": true,
    "slack": false,
    "google-drive": false
  },
  "disabledMcpServers": ["unused-mcp-1", "unused-mcp-2"]
}
```

#### 2. Project-Specific Configs
Create `CLAUDE.md` at project root:

```markdown
---
tools: Read, Write, Edit, Bash, Grep
enabledMcpServers:
  - github
  - supabase
disabledMcpServers:
  - google-drive
  - slack
---

# MyProject Configuration
...
```

#### 3. Tool Selection Strategy

Use this decision tree:

```
Need file access?
├─ Yes → Use Read, Write, Edit (always available, no MCP)
└─ No → Continue

Need shell commands?
├─ Yes → Use Bash (always available, no MCP)
└─ No → Continue

Need to search code?
├─ Yes → Use Grep (always available, no MCP)
└─ No → Continue

Need git operations?
├─ Yes → Use Bash + git (no MCP needed)
└─ No → Continue

Need external service access?
├─ GitHub → Enable 'github' MCP
├─ Database → Enable 'supabase' or 'postgres' MCP
├─ Cloud Deploy → Enable 'vercel' or 'railway' MCP
└─ Communication → Enable 'slack' or 'gmail' MCP
```

## Token Usage Optimization

### 1. System Prompt Optimization

Instead of:
```markdown
You are an expert full-stack developer with 10 years of experience...
[long description]
```

Use concise version with skills:
```markdown
You are a full-stack developer. Use tdd-workflow skill for new features.
```

### 2. Skill-Based Context Injection

Let skills provide context instead of system prompt:

```markdown
# Use /tdd for test-driven development
# Use /plan before major changes
# Use /code-review after implementation
```

### 3. Hook-Based Context Loading

Use `session-start.js` hook to load only necessary context:

```javascript
// Load context only when needed
if (hasKeyword('test')) {
  injectSkill('tdd-workflow');
}
if (hasKeyword('security')) {
  injectSkill('security-review');
}
```

## Session Optimization

### Before Starting

1. **Disable unused MCPs**
```bash
node scripts/setup-package-manager.js --detect
```

2. **Pick 5-10 most-used agents**
```bash
# Don't load all agents at once
# Copy only needed ones to ~/.claude/agents/
```

3. **Select relevant skills**
```bash
# Copy only relevant skills for current project
# Example: for React project, copy only frontend-patterns
```

### During Development

1. **Use TDD workflow to keep context focused**
```bash
/tdd implement user authentication
```

2. **Plan before major changes**
```bash
/plan refactor payment system
```

3. **Checkpoint to save progress**
```bash
/checkpoint feature-complete
```

## Measurement and Monitoring

### Token Budget

Create a budget by context type:
- **System Prompt**: 1000 tokens (5%)
- **Tools/MCPs**: 30,000 tokens (15%)
- **Conversation History**: 50,000 tokens (25%)
- **Code Context**: 70,000 tokens (35%)
- **Reserve**: 48,000 tokens (20%)

### Monitoring

In Claude Code, check:
```bash
# View current token usage
/explain-usage
```

## Best Practices

### ✅ DO

- Start sessions with `/plan`
- Use `/tdd` for new features
- Use `/code-review` before merging
- Create checkpoints regularly
- Keep MCPs under 15 for most projects
- Use skills instead of long system prompts
- Profile token usage with `/explain-usage`

### ❌ DON'T

- Enable all 30+ MCPs at once
- Use long system prompts (> 5000 tokens)
- Keep entire codebase in context
- Use console.log for debugging (wastes tokens)
- Enable MCPs for features you won't use
- Keep conversation history > 100k tokens

## Project-Specific Optimizations

### Frontend Project (React/Next.js)
```json
{
  "enabledMcpServers": ["github", "vercel"],
  "skills": ["frontend-patterns", "tdd-workflow", "coding-standards"],
  "agents": ["architect", "code-reviewer", "e2e-runner"]
}
```

### Backend Project (Node.js/Python)
```json
{
  "enabledMcpServers": ["github", "postgres", "redis"],
  "skills": ["backend-patterns", "tdd-workflow", "security-review"],
  "agents": ["architect", "code-reviewer", "build-error-resolver"]
}
```

### Full-Stack Project
```json
{
  "enabledMcpServers": ["github", "vercel", "postgres"],
  "skills": ["frontend-patterns", "backend-patterns", "tdd-workflow"],
  "agents": ["architect", "code-reviewer", "e2e-runner", "build-error-resolver"]
}
```

## Advanced Optimization

### Continuous Learning Integration

Use the continuous-learning skill to extract patterns and reuse context:

1. **Enable automatic pattern extraction**
```bash
/learn [after completing feature]
```

2. **Review learned patterns**
```bash
cat ~/.claude/skills/learned/patterns.md
```

3. **Reuse in future sessions**
```bash
# Learned patterns are automatically available
```

### Strategic Compaction

When approaching context limits:

1. **Generate compaction suggestions**
```bash
/checkpoint review-progress
```

2. **Review suggestions**
```
Suggested compactions:
- Consolidate test files (saves 5k tokens)
- Archive session notes (saves 3k tokens)
- Update learning patterns (saves 2k tokens)
```

3. **Execute compaction**
- Run suggested actions
- Clear session history
- Start fresh with learned patterns

## Real-World Examples

### Working on zenith.chat (the winning project)
1. Keep 10 MCPs: github, vercel, supabase, postgres, redis, stripe, openai, email, slack, analytics
2. Use 6 agents: architect, code-reviewer, e2e-runner, security-reviewer, build-error-resolver, tdd-guide
3. 3 active skills: tdd-workflow, backend-patterns, security-review
4. Token usage: ~60k used, ~140k available for conversation
5. Sessions last 1-2 hours with multiple features

## FAQ

**Q: How many MCPs should I enable?**
A: 5-10 for focused work, 15-20 for broader projects, max 30 total

**Q: Should I use all skills?**
A: No. Load only skills relevant to current task. Swap them between sessions.

**Q: What if I run out of tokens?**
A: Use `/checkpoint`, archive old context, and start a new focused session

**Q: Can I customize token limits?**
A: Not in Claude Code itself, but you can optimize what you load to stay under 200k effective limit

**Q: How do I measure improvements?**
A: Use `/explain-usage` before and after optimizations to see what changed

---

**Remember**: More tools ≠ faster development. Strategic focus and token efficiency matter more.
