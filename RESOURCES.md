# Resources & References

A collection of helpful resources for using Everything Claude Code effectively.

## Official Guides

### Getting Started
- **[Installation Guide](INSTALL.md)** - Step-by-step setup instructions
- **[README](README.md)** - Project overview and features
- **[Contributing Guide](CONTRIBUTING.md)** - How to contribute

### Deep Dives
- **[Shorthand Guide](https://x.com/affaanmustafa/status/2012378465664745795)** ⭐ Start here
  - Setup and foundations
  - Philosophy and principles
  - Quick command reference

- **[Longform Guide](https://x.com/affaanmustafa/status/2014040193557471352)** ⭐ Advanced topics
  - Token optimization
  - Memory persistence
  - Continuous learning
  - Verification loops
  - Parallelization strategies

### This Repository
- **[Performance Optimization](PERFORMANCE.md)** - Context window management
- **[Changelog](CHANGELOG.md)** - Version history and updates
- **[Examples](examples/)** - Project configuration examples

## Core Concepts

### Agents
Specialized subagents that handle delegated tasks:
- **Planner** - Break down features into phases
- **Architect** - System design decisions
- **Code Reviewer** - Quality and security checks
- **Security Reviewer** - Vulnerability analysis
- **TDD Guide** - Test-driven development
- **E2E Runner** - End-to-end testing with Playwright
- **Build Error Resolver** - Debug build failures
- **Doc Updater** - Keep documentation in sync
- **Refactor Cleaner** - Remove dead code

Learn more: See `agents/` directory

### Skills
Workflow definitions for common development tasks:
- **TDD Workflow** - Red-Green-Refactor cycle
- **Coding Standards** - Language best practices
- **Backend Patterns** - APIs, databases, caching
- **Frontend Patterns** - React, Next.js
- **Security Review** - Security checklist
- **Continuous Learning** - Extract patterns
- **Strategic Compaction** - Optimize context
- **Verification Loop** - Continuous evaluation

Learn more: See `skills/` directory

### Commands
Slash commands for quick execution:
- `/tdd` - Start TDD workflow
- `/plan` - Create implementation plan
- `/code-review` - Review code quality
- `/e2e` - Generate E2E tests
- `/build-fix` - Fix build errors
- `/refactor-clean` - Clean up code
- `/learn` - Extract patterns
- `/checkpoint` - Save state
- `/verify` - Run verification
- `/orchestrate` - Coordinate multiple agents

Learn more: See `commands/` directory

### Rules
Always-follow guidelines:
- **Security** - Never hardcode secrets
- **Coding Style** - File size, nesting limits
- **Testing** - 80%+ coverage requirement
- **Git Workflow** - Commit format, PR process
- **Agents** - When to delegate
- **Performance** - Model selection, optimization
- **Hooks** - Trigger configuration
- **Patterns** - Reusable solutions

Learn more: See `rules/` directory

## Workflow Examples

### Building a New Feature (TDD)
```bash
# 1. Plan the feature
/plan Implement user authentication with JWT

# 2. Create implementation plan (get confirmation)

# 3. Start TDD workflow
/tdd user authentication

# 4. After implementation, review code
/code-review

# 5. Save progress
/checkpoint feature-auth-complete
```

### Refactoring Existing Code
```bash
# 1. Plan the refactoring
/plan Refactor payment processing module

# 2. Review current code
/code-review

# 3. Clean up dead code
/refactor-clean

# 4. Update documentation
/update-docs

# 5. Run E2E tests to verify
/e2e payment flow
```

### Debugging Build Errors
```bash
# 1. Get detailed error analysis
/build-fix

# 2. Agent will identify and fix issues

# 3. Review changes
/code-review

# 4. Verify build passes
# Run: npm run build
```

## Advanced Topics

### Token Optimization
- Enable only necessary MCPs (5-15 per project)
- Use skills for context instead of long prompts
- Load agents on-demand
- Use `/checkpoint` to save progress
- See [PERFORMANCE.md](PERFORMANCE.md) for detailed guidance

### Memory Persistence
- Sessions automatically save context
- Use hooks for custom persistence
- Load context on session start
- Review `hooks/` for examples

### Continuous Learning
- Use `/learn` to extract patterns
- Patterns saved to `~/.claude/skills/learned/`
- Reuse patterns in future sessions
- See `skills/continuous-learning/` for details

### Verification Loops
- Checkpoint methodology for incremental verification
- Continuous verification during development
- Grader types for different evaluation needs
- Pass@k metrics for quality assurance
- See `skills/verification-loop/` for implementation

## External Resources

### Claude Code
- [Claude Code Documentation](https://claude.ai/docs)
- [Claude Code GitHub](https://github.com/anthropics/claude-code)
- [Claude Code Discussions](https://github.com/anthropics/claude-code/discussions)

### Testing
- [Jest Documentation](https://jestjs.io/)
- [Vitest Documentation](https://vitest.dev/)
- [Playwright Documentation](https://playwright.dev/)
- [Testing Library](https://testing-library.com/)

### Design Patterns
- [Refactoring.guru Patterns](https://refactoring.guru/design-patterns)
- [React Patterns](https://react-patterns.com/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

### Security
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Snyk Vulnerability Database](https://snyk.io/vulnerability-scanner/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)

### Performance
- [Web Vitals](https://web.dev/vitals/)
- [Performance Budgets](https://www.performancebudget.io/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)

## Community

### Official Channels
- **Creator**: [@affaanmustafa](https://x.com/affaanmustafa) on Twitter/X
- **Company**: [WorldFlowAI](https://worldflow.ai)
- **Product**: [zenith.chat](https://zenith.chat) - Built with Claude Code

### Getting Help
1. Check relevant documentation (README, skill files, agent files)
2. Review examples in `examples/` directory
3. Search for similar issues in GitHub issues
4. Open a new issue with detailed context
5. Follow [Contributing Guide](CONTRIBUTING.md)

## Tips & Tricks

### Productivity Hacks
- Use `/plan` before every major change (forces thinking)
- Run `/code-review` on your own code (catches mistakes early)
- Use `/checkpoint` multiple times per session
- Enable `/learn` after complex features (save patterns)

### Common Mistakes to Avoid
- ❌ Enabling all MCPs at once (context waste)
- ❌ Skipping `/plan` for "simple" features (often not simple)
- ❌ Not running `/code-review` before commit
- ❌ Ignoring test coverage requirements
- ❌ Mixing multiple features in one session

### Best Practices
- ✅ Start with `/plan`
- ✅ Use TDD workflow (`/tdd`)
- ✅ Review code (`/code-review`)
- ✅ Save progress (`/checkpoint`)
- ✅ Learn patterns (`/learn`)
- ✅ Keep MCPs focused (5-10 per project)
- ✅ Monitor token usage (`/explain-usage`)

## Quick Reference

### Essential Commands
```bash
/plan <feature>          # Create implementation plan
/tdd <feature>           # Test-driven development
/code-review             # Review code quality
/e2e <flow>              # Generate E2E tests
/build-fix               # Fix build errors
/refactor-clean          # Clean up code
/checkpoint <name>       # Save progress
/verify                  # Run verification
/learn                   # Extract patterns
/setup-pm                # Configure package manager
```

### Essential Agents
```
@planner                 # Planning and breaking down work
@architect              # System design
@code-reviewer          # Code quality and security
@security-reviewer      # Vulnerability analysis
@tdd-guide             # TDD methodology
@e2e-runner            # End-to-end testing
```

### Installation
```bash
# Automatic installation
node scripts/install.js

# Manual installation
cp -r agents/* ~/.claude/agents/
cp -r skills/* ~/.claude/skills/
cp -r commands/* ~/.claude/commands/
cp -r rules/* ~/.claude/rules/
# Merge hooks manually into ~/.claude/settings.json
```

## Troubleshooting

### Issue: "Command not found"
**Solution**: Ensure skills/agents/commands are installed in correct directories

### Issue: Tests failing
**Solution**: Ensure Node.js 18+ is installed (`node --version`)

### Issue: Context window running out
**Solution**: See [PERFORMANCE.md](PERFORMANCE.md) for optimization strategies

### Issue: Hooks not working
**Solution**: Verify hooks are properly merged into `~/.claude/settings.json` with valid JSON

### Issue: MCPs not available
**Solution**: Restart Claude Code after updating `.claude.json` or `settings.json`

---

**For more detailed help**, start with:
1. [Installation Guide](INSTALL.md)
2. [Shorthand Guide](https://x.com/affaanmustafa/status/2012378465664745795)
3. [Performance Optimization](PERFORMANCE.md)
4. Review examples in `examples/` directory

**Last updated**: 2025-01-15
