#!/usr/bin/env node
/**
 * Automated installation script for Everything Claude Code
 * Works on Windows, macOS, and Linux
 *
 * Usage: node scripts/install.js [--verify-only] [--uninstall]
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const utils = require('./lib/utils');

const args = process.argv.slice(2);
const verifyOnly = args.includes('--verify-only');
const uninstall = args.includes('--uninstall');

const REPO_ROOT = path.join(__dirname, '..');
const AGENTS_DIR = 'agents';
const SKILLS_DIR = 'skills';
const COMMANDS_DIR = 'commands';
const RULES_DIR = 'rules';

// CLI colors
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logStep(num, title) {
  log(`\n[${'='.repeat(60)}]`, 'cyan');
  log(`Step ${num}: ${title}`, 'blue');
  log(`[${'='.repeat(60)}]\n`, 'cyan');
}

function logSuccess(message) {
  log(`✓ ${message}`, 'green');
}

function logError(message) {
  log(`✗ ${message}`, 'red');
}

function logWarning(message) {
  log(`⚠ ${message}`, 'yellow');
}

/**
 * Detect Claude Code configuration directory
 */
function detectClaudeDir() {
  const claudeDir = utils.getClaudeDir();

  if (!fs.existsSync(claudeDir)) {
    logError('Claude Code configuration directory not found');
    log(`Expected location: ${claudeDir}`, 'yellow');
    log('Ensure Claude Code is installed and has been run at least once', 'yellow');
    process.exit(1);
  }

  logSuccess(`Found Claude Code config at: ${claudeDir}`);
  return claudeDir;
}

/**
 * Copy agents
 */
function copyAgents(claudeDir) {
  const srcDir = path.join(REPO_ROOT, AGENTS_DIR);
  const destDir = path.join(claudeDir, AGENTS_DIR);

  utils.ensureDir(destDir);

  const agents = fs.readdirSync(srcDir).filter(f => f.endsWith('.md'));

  agents.forEach(agent => {
    const src = path.join(srcDir, agent);
    const dest = path.join(destDir, agent);
    fs.copyFileSync(src, dest);
    logSuccess(`Installed agent: ${agent}`);
  });

  return agents.length;
}

/**
 * Copy skills
 */
function copySkills(claudeDir) {
  const srcDir = path.join(REPO_ROOT, SKILLS_DIR);
  const destDir = path.join(claudeDir, SKILLS_DIR);

  utils.ensureDir(destDir);

  const skills = fs.readdirSync(srcDir).filter(f => {
    return fs.statSync(path.join(srcDir, f)).isDirectory();
  });

  skills.forEach(skill => {
    const src = path.join(srcDir, skill);
    const dest = path.join(destDir, skill);

    if (fs.existsSync(dest)) {
      fs.rmSync(dest, { recursive: true });
    }

    // Recursive copy
    fs.cpSync(src, dest, { recursive: true });
    logSuccess(`Installed skill: ${skill}`);
  });

  return skills.length;
}

/**
 * Copy commands
 */
function copyCommands(claudeDir) {
  const srcDir = path.join(REPO_ROOT, COMMANDS_DIR);
  const destDir = path.join(claudeDir, COMMANDS_DIR);

  utils.ensureDir(destDir);

  const commands = fs.readdirSync(srcDir).filter(f => f.endsWith('.md'));

  commands.forEach(command => {
    const src = path.join(srcDir, command);
    const dest = path.join(destDir, command);
    fs.copyFileSync(src, dest);
    logSuccess(`Installed command: ${command}`);
  });

  return commands.length;
}

/**
 * Copy rules
 */
function copyRules(claudeDir) {
  const srcDir = path.join(REPO_ROOT, RULES_DIR);
  const destDir = path.join(claudeDir, RULES_DIR);

  utils.ensureDir(destDir);

  const rules = fs.readdirSync(srcDir).filter(f => f.endsWith('.md'));

  rules.forEach(rule => {
    const src = path.join(srcDir, rule);
    const dest = path.join(destDir, rule);
    fs.copyFileSync(src, dest);
    logSuccess(`Installed rule: ${rule}`);
  });

  return rules.length;
}

/**
 * Merge hooks into settings.json
 */
function mergeHooks(claudeDir) {
  const settingsPath = path.join(claudeDir, 'settings.json');
  const hooksPath = path.join(REPO_ROOT, 'hooks', 'hooks.json');

  let settings = {};

  if (fs.existsSync(settingsPath)) {
    try {
      settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
      logSuccess('Loaded existing settings.json');
    } catch (e) {
      logError(`Failed to parse settings.json: ${e.message}`);
      return false;
    }
  }

  let hooks = [];
  try {
    hooks = JSON.parse(fs.readFileSync(hooksPath, 'utf8'));
  } catch (e) {
    logError(`Failed to parse hooks.json: ${e.message}`);
    return false;
  }

  if (!settings.hooks) {
    settings.hooks = [];
  }

  // Merge hooks (avoid duplicates by matcher)
  const existingMatchers = new Set(settings.hooks.map(h => h.matcher));
  hooks.forEach(hook => {
    if (!existingMatchers.has(hook.matcher)) {
      settings.hooks.push(hook);
      logSuccess(`Merged hook: ${hook.matcher.substring(0, 50)}...`);
    }
  });

  fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2));
  logSuccess('Updated settings.json with hooks');

  return true;
}

/**
 * Verify installation
 */
function verifyInstallation(claudeDir) {
  log('\nVerifying installation...', 'cyan');

  const checks = [
    { path: path.join(claudeDir, 'agents'), name: 'Agents directory' },
    { path: path.join(claudeDir, 'skills'), name: 'Skills directory' },
    { path: path.join(claudeDir, 'commands'), name: 'Commands directory' },
    { path: path.join(claudeDir, 'rules'), name: 'Rules directory' },
    { path: path.join(claudeDir, 'settings.json'), name: 'Settings file' }
  ];

  let allPassed = true;

  checks.forEach(check => {
    if (fs.existsSync(check.path)) {
      logSuccess(`${check.name} verified`);
    } else {
      logError(`${check.name} not found`);
      allPassed = false;
    }
  });

  return allPassed;
}

/**
 * Run tests
 */
function runTests() {
  log('\nRunning test suite...', 'cyan');

  try {
    const output = execSync('node tests/run-all.js', {
      cwd: REPO_ROOT,
      encoding: 'utf8'
    });

    console.log(output);
    return true;
  } catch (e) {
    logError('Test suite failed');
    console.log(e.stdout || e.message);
    return false;
  }
}

/**
 * Main installation flow
 */
function main() {
  log('\n╔════════════════════════════════════════════════════════╗', 'cyan');
  log('║    Everything Claude Code - Installation Script        ║', 'cyan');
  log('╚════════════════════════════════════════════════════════╝\n', 'cyan');

  const claudeDir = detectClaudeDir();

  if (uninstall) {
    logStep(1, 'Uninstalling Everything Claude Code');

    const dirs = [AGENTS_DIR, SKILLS_DIR, COMMANDS_DIR, RULES_DIR];
    dirs.forEach(dir => {
      const dirPath = path.join(claudeDir, dir);
      if (fs.existsSync(dirPath)) {
        fs.rmSync(dirPath, { recursive: true });
        logSuccess(`Removed ${dir}`);
      }
    });

    logSuccess('\nUninstallation complete!');
    return;
  }

  if (verifyOnly) {
    const success = verifyInstallation(claudeDir);
    process.exit(success ? 0 : 1);
    return;
  }

  let totalInstalled = 0;

  logStep(1, 'Installing Agents');
  totalInstalled += copyAgents(claudeDir);

  logStep(2, 'Installing Skills');
  totalInstalled += copySkills(claudeDir);

  logStep(3, 'Installing Commands');
  totalInstalled += copyCommands(claudeDir);

  logStep(4, 'Installing Rules');
  totalInstalled += copyRules(claudeDir);

  logStep(5, 'Merging Hooks');
  mergeHooks(claudeDir);

  logStep(6, 'Verifying Installation');
  const verified = verifyInstallation(claudeDir);

  logStep(7, 'Running Tests');
  const testsPass = runTests();

  log('\n╔════════════════════════════════════════════════════════╗', 'cyan');
  if (verified && testsPass) {
    logSuccess('Installation completed successfully!');
    log('╚════════════════════════════════════════════════════════╝\n', 'cyan');

    log('Next steps:', 'blue');
    log('1. Restart Claude Code', 'yellow');
    log('2. Try a command: /plan <your feature>', 'yellow');
    log('3. Read the guides:', 'yellow');
    log('   - Shorthand: https://x.com/affaanmustafa/status/2012378465664745795', 'yellow');
    log('   - Longform: https://x.com/affaanmustafa/status/2014040193557471352\n', 'yellow');
  } else {
    logError('Installation completed with errors');
    log('╚════════════════════════════════════════════════════════╝\n', 'cyan');
    process.exit(1);
  }
}

// Run installation
main();
