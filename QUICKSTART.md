# Quick Start Guide

Get up and running with Everything Claude Code in 5 minutes.

## 1. Installation (2 minutes)

```bash
# Clone the repository
git clone https://github.com/WorldFlowAI/everything-claude-code.git
cd everything-claude-code

# Run automatic installation
node scripts/install.js

# Restart Claude Code (important!)
```

That's it! All agents, skills, commands, and rules are now installed.

## 2. First Commands (3 minutes)

### Try Planning
```bash
/plan I want to build a user authentication system
```

Claude will ask for confirmation before proceeding.

### Try Test-Driven Development
```bash
/tdd implement email verification flow
```

Claude will guide you through the TDD process:
1. Write tests first
2. Implementation
3. Refactoring
4. Coverage verification

### Try Code Review
After writing some code:
```bash
/code-review
```

Claude will review your code for quality, security, and best practices.

## 3. Key Concepts (2 minutes)

### Agents (Delegated Specialists)
When you need focused expertise, use agents:
- `@planner` - Break down features
- `@architect` - Design decisions
- `@code-reviewer` - Quality review
- `@security-reviewer` - Security check
- `@e2e-runner` - End-to-end testing

### Commands (Workflow Starters)
Commands guide you through complete workflows:
- `/plan` - Before any coding
- `/tdd` - For new features
- `/code-review` - After implementation
- `/e2e` - For testing
- `/build-fix` - When builds fail

### Skills (Knowledge Packages)
Skills provide methodology and patterns:
- TDD Workflow - Test-driven development
- Security Review - Security checklist
- Backend Patterns - API, DB, caching
- Frontend Patterns - React, UI patterns
- Coding Standards - Language best practices

### Rules (Always-Follow Guidelines)
Rules ensure consistency:
- Security - No hardcoded secrets
- Testing - 80%+ coverage
- Performance - Model selection
- Git Workflow - Commit standards

## 4. Workflow Example

### Building a Feature from Scratch

**Step 1: Plan** (10 minutes)
```bash
/plan I need to add real-time notifications
```
- Claude breaks down the work
- Identifies risks
- Creates phases
- Waits for your confirmation

**Step 2: Implement** (1-2 hours)
```bash
/tdd implement notification system
```
- Write tests first
- Implement code
- Verify coverage
- Refactor

**Step 3: Review** (15 minutes)
```bash
/code-review
```
- Security check
- Code quality
- Performance
- Best practices

**Step 4: Test** (15 minutes)
```bash
/e2e verify notification flow
```
- End-to-end test
- User journey verification
- Edge cases

**Step 5: Save Progress** (1 minute)
```bash
/checkpoint notification-feature-complete
```
- Saves session state
- Extracts patterns for reuse

## 5. Common Workflows

### Quick Bug Fix
```bash
/plan Fix bug: users can't verify email
# (confirm plan)
# (write fix)
/code-review
```

### Refactor Existing Code
```bash
/plan Refactor payment module for clarity
# (confirm plan)
/refactor-clean
# (review changes)
/code-review
```

### Add Security Feature
```bash
/plan Add rate limiting to API
# (confirm plan)
/tdd implement rate limiting
# (after implementation)
/security-reviewer
# (implement suggestions)
```

## 6. Best Practices

### ✅ DO
- Start with `/plan` - Always
- Use `/tdd` for new features
- Run `/code-review` before commit
- Use `/checkpoint` to save progress
- Keep sessions focused (1-2 hours max)

### ❌ DON'T
- Skip `/plan` - It saves time overall
- Jump to implementation without tests
- Commit without `/code-review`
- Enable all MCPs at once (wastes tokens)
- Keep giant context windows

## 7. Getting Help

### Quick Questions
- Check [README.md](README.md) for overview
- See [RESOURCES.md](RESOURCES.md) for references
- Review examples in `examples/` directory

### Detailed Help
- [Installation Guide](INSTALL.md) - Setup troubleshooting
- [Performance Guide](PERFORMANCE.md) - Token optimization
- [Shorthand Guide](https://x.com/affaanmustafa/status/2012378465664745795) - Foundations
- [Longform Guide](https://x.com/affaanmustafa/status/2014040193557471352) - Advanced

### Agent Help
```bash
# Use @ to mention an agent
@architect What's the best way to structure this API?
@security-reviewer Check this for vulnerabilities
@tdd-guide Walk me through test-driven development
```

## 8. Command Reference

| Command | Use For |
|---------|---------|
| `/plan` | Break down features before coding |
| `/tdd` | Test-driven development workflow |
| `/code-review` | Review code quality |
| `/security-reviewer` | Security analysis |
| `/e2e` | End-to-end testing |
| `/build-fix` | Fix build errors |
| `/refactor-clean` | Clean up dead code |
| `/checkpoint` | Save session state |
| `/verify` | Run verification loop |
| `/learn` | Extract patterns |
| `/orchestrate` | Multi-agent coordination |
| `/setup-pm` | Configure package manager |

## 9. Token Optimization

Claude has a 200k token context window. Here's how to use it effectively:

**Enable only necessary MCPs** (5-10):
```bash
# Instead of 30 MCPs enabled, pick your main ones
# Example for full-stack:
- github
- vercel  
- postgres
- stripe
# (disable the rest)
```

**Monitor usage**:
```bash
/explain-usage
```

See [PERFORMANCE.md](PERFORMANCE.md) for detailed optimization.

## 10. Your First Session

### Estimated Time: 30 minutes

1. **Installation** (5 min)
   - Run `node scripts/install.js`
   - Restart Claude Code

2. **Try Planning** (10 min)
   - `/plan Create user authentication`
   - Read the plan Claude creates
   - Say "yes" to confirm

3. **Try TDD** (10 min)
   - `/tdd Simple counter component`
   - Follow the workflow
   - See tests → code → refactor

4. **Try Code Review** (5 min)
   - `/code-review`
   - See Claude analyze your code

5. **Celebrate** 🎉
   - You've mastered the basics!

## Next Steps

1. **Read Full Guides**
   - [Shorthand Guide](https://x.com/affaanmustafa/status/2012378465664745795) (20 min)
   - [Longform Guide](https://x.com/affaanmustafa/status/2014040193557471352) (1 hour)

2. **Customize for Your Stack**
   - Review `examples/CLAUDE.md`
   - Create your own `CLAUDE.md` in project root
   - Select only needed skills/agents

3. **Build Something Real**
   - Create a real feature using `/plan` + `/tdd`
   - Review with `/code-review`
   - Test with `/e2e`

4. **Share & Contribute**
   - Star the repo ⭐
   - Contribute improvements
   - Share your favorite workflows

## Tips

### Save Time
- Use `/plan` first - it prevents wasted work
- Trust the TDD workflow - it's faster overall
- Use `/code-review` on your own code - catches issues early

### Stay Efficient
- One feature per session (1-2 hours)
- Use `/checkpoint` to save progress
- Monitor token usage with `/explain-usage`
- Disable unused MCPs and skills

### Learn Patterns
- Use `/learn` after complex features
- Save patterns in `~/.claude/skills/learned/`
- Reuse patterns in future sessions

---

**Ready to build?** Run `node scripts/install.js` and try `/plan` now! 🚀
