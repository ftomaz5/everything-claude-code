# Changelog

All notable changes to the Everything Claude Code project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Automated installation script (`scripts/install.js`)
- GitHub Actions CI/CD pipeline for testing across platforms
- Comprehensive installation guide (INSTALL.md)
- Enhanced documentation with examples
- CLI improvements and better error messages

### Changed
- Improved hook error handling
- Better package manager detection logic
- Refactored utility functions for clarity

### Fixed
- Windows path handling in scripts
- Hook merging in settings.json
- Package manager detection edge cases

## [1.0.0] - 2025-01-15

### Added
- Complete Claude Code toolkit with agents, skills, commands, and rules
- Cross-platform support (Windows, macOS, Linux)
- Comprehensive test suite (45+ tests)
- Multiple agents:
  - Planner: Feature implementation planning
  - Architect: System design decisions
  - Code Reviewer: Quality and security review
  - Security Reviewer: Vulnerability analysis
  - TDD Guide: Test-driven development
  - E2E Runner: Playwright end-to-end testing
  - Build Error Resolver: Build failure diagnosis
  - Doc Updater: Documentation synchronization
  - Refactor Cleaner: Dead code removal

- Multiple skills:
  - TDD Workflow: Test-driven development methodology
  - Coding Standards: Language-specific best practices
  - Backend Patterns: API, database, caching patterns
  - Frontend Patterns: React, Next.js patterns
  - Security Review: Security checklist
  - Continuous Learning: Pattern extraction
  - Strategic Compaction: Context optimization
  - Eval Harness: Verification loop evaluation
  - ClickHouse IO: Data warehouse patterns

- 15+ slash commands:
  - /tdd: Test-driven development workflow
  - /plan: Implementation planning
  - /code-review: Code quality review
  - /e2e: E2E test generation
  - /build-fix: Build error resolution
  - /refactor-clean: Dead code removal
  - /learn: Pattern extraction
  - /checkpoint: Verification state save
  - /verify: Verification loop
  - /setup-pm: Package manager setup
  - /orchestrate: Multi-agent coordination
  - /eval: Evaluation harness
  - /test-coverage: Coverage verification

- 8 core rules:
  - Security guidelines
  - Coding style standards
  - Testing requirements
  - Git workflow
  - Agent delegation rules
  - Performance optimization
  - Hook configuration
  - Pattern recommendations

- Advanced features:
  - Hooks for session lifecycle management
  - Memory persistence across sessions
  - Automatic pattern learning
  - MCP server configurations
  - Context window management
  - Strategic compaction suggestions

### Features
- Plugin-based architecture for easy customization
- 8,700+ lines of production-tested configurations
- Comprehensive documentation and guides
- Test suite with 45+ tests
- Cross-platform shell script support via Node.js
- Automatic package manager detection

## Platform Support

- ✅ Windows (PowerShell, Command Prompt)
- ✅ macOS (Bash, Zsh)
- ✅ Linux (Bash, Sh)

## Known Issues

- Context window management requires careful MCP selection (recommended max 30)
- Email MCP requires proper SPF/DKIM configuration
- Real-time hooks may add ~100ms to tool execution

## Contributors

- [Affaan Mustafa](https://x.com/affaanmustafa) - Creator, Anthropic Hackathon Winner
- WorldFlowAI Team

## License

MIT - See LICENSE file for details

## Links

- [Shorthand Guide](https://x.com/affaanmustafa/status/2012378465664745795)
- [Longform Guide](https://x.com/affaanmustafa/status/2014040193557471352)
- [zenith.chat](https://zenith.chat) - Built entirely with Claude Code
