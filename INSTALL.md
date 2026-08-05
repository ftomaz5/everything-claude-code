# Installation Guide - Everything Claude Code

## Quick Start (Recommended)

### Option 1: Automated Installation Script

Run the automatic installation script to set everything up:

```bash
# Clone the repo
git clone https://github.com/WorldFlowAI/everything-claude-code.git
cd everything-claude-code

# Run installation script
node scripts/install.js
```

This will:
- ✅ Detect your Claude Code setup
- ✅ Copy agents to `~/.claude/agents/`
- ✅ Copy skills to `~/.claude/skills/`
- ✅ Copy commands to `~/.claude/commands/`
- ✅ Copy rules to `~/.claude/rules/`
- ✅ Merge hooks into `~/.claude/settings.json`
- ✅ Configure MCPs in `~/.claude.json`
- ✅ Run all tests to verify installation

### Option 2: Manual Installation

1. **Copy Agents**
```bash
cp -r agents/*.md ~/.claude/agents/
```

2. **Copy Skills**
```bash
cp -r skills/* ~/.claude/skills/
```

3. **Copy Commands**
```bash
cp -r commands/*.md ~/.claude/commands/
```

4. **Copy Rules**
```bash
cp -r rules/*.md ~/.claude/rules/
```

5. **Add Hooks to Settings**
- Open `~/.claude/settings.json`
- Copy hooks from `hooks/hooks.json` into your settings file

6. **Configure MCPs**
- Copy desired MCPs from `mcp-configs/mcp-servers.json` to `~/.claude.json`
- Replace `YOUR_*_HERE` placeholders with actual API keys

## Verification

```bash
# Run test suite
node tests/run-all.js

# Verify installation in Claude Code
/plugin list
# Should show "everything-claude-code" if installed as plugin
```

## Platform Support

- ✅ Windows (PowerShell)
- ✅ macOS (Bash)
- ✅ Linux (Bash)

## Troubleshooting

### Issue: "Claude config directory not found"
**Solution**: Ensure Claude Code is installed and has been run at least once

### Issue: Hooks not working
**Solution**: Verify hooks.json is correctly merged into ~/.claude/settings.json using proper JSON syntax

### Issue: MCPs not available
**Solution**: Restart Claude Code after updating .claude.json

### Issue: Tests failing
**Solution**: Ensure Node.js 18+ is installed
```bash
node --version  # Should be v18.0.0 or higher
```

## Getting Help

1. Check [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines
2. Review [README.md](README.md) for full feature overview
3. See [examples/](examples/) for project configuration examples

## Next Steps

After installation:

1. **Read the Guides**
   - [Shorthand Guide](https://x.com/affaanmustafa/status/2012378465664745795)
   - [Longform Guide](https://x.com/affaanmustafa/status/2014040193557471352)

2. **Try a Command**
   ```bash
   /plan I want to add a new feature
   ```

3. **Use TDD Workflow**
   ```bash
   /tdd [feature description]
   ```

4. **Run Code Review**
   ```bash
   /code-review
   ```

## Uninstalling

To remove everything-claude-code:

```bash
# Remove agents
rm ~/.claude/agents/{planner,architect,code-reviewer,security-reviewer,tdd-guide,build-error-resolver,e2e-runner,doc-updater,refactor-cleaner}.md

# Remove skills
rm -rf ~/.claude/skills/{tdd-workflow,coding-standards,backend-patterns,frontend-patterns,security-review}

# Remove commands
rm ~/.claude/commands/{tdd,plan,code-review,e2e,build-fix,refactor-clean,checkpoint,verify,learn,eval,orchestrate,setup-pm,test-coverage,update-codemaps,update-docs}.md

# Remove rules
rm ~/.claude/rules/{agents,coding-style,git-workflow,hooks,patterns,performance,security,testing}.md

# Remove from settings.json
# Manually remove hooks entries from ~/.claude/settings.json
```

Or use the uninstall script:
```bash
node scripts/uninstall.js
```
