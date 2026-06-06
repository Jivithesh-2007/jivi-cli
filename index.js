#!/usr/bin/env node

const chalk = require('chalk').default || require('chalk');
const figlet = require('figlet');
const ora = require('ora').default || require('ora');
const cliProgress = require('cli-progress');

const pkg = (() => {
  try {
    return require('./package.json');
  } catch {
    return { version: '0.0.0' };
  }
})();

const LAST_UPDATED = '2026-06-06';
const VERSION = pkg.version || '0.0.0';

// In-memory command history simulation (per process)
const history = [];

const COLORS = {
  neonGreen: chalk.green,
  neonCyan: chalk.cyan,
  neonPurple: chalk.magenta,
  neonPink: chalk.magenta,
  neonYellow: chalk.yellow,

  dim: chalk.gray,
  white: chalk.white,
};

function banner() {
  const text = figlet.textSync('JIVI', {
    horizontalLayout: 'full',
    font: 'ANSI Shadow',
    width: 80,
  });

  return [
    COLORS.neonCyan(text),
    chalk.gray(`  • Futuristic Terminal Module`),
    chalk.gray(`  • Version ${VERSION}  |  Last updated ${LAST_UPDATED}`),
  ].join('\n');
}

function headerBar() {
  const left = `${COLORS.neonGreen('●')} ${COLORS.neonCyan('NEON LINK')} ${COLORS.neonGreen('●')}`;
  const right = `${COLORS.neonPink('JIVI')} ${chalk.gray('•')} ${COLORS.neonPurple('READY')}`;
  const pad = Math.max(0, process.stdout.columns ? process.stdout.columns - (left.length + right.length) : 10);
  return left + ' '.repeat(pad) + right;
}

function typing(text, opts = {}) {
  const {
    delay = 18,
    color = chalk.white,
    prefix = '',
    newline = true,
    jitter = 0.35,
  } = opts;

  return new Promise((resolve) => {
    const chars = String(text).split('');
    let i = 0;

    const interval = setInterval(() => {
      const ch = chars[i++];
      if (ch === undefined) {
        clearInterval(interval);
        if (newline) process.stdout.write('\n');
        resolve();
        return;
      }
      const shouldJitter = Math.random() < jitter;
      const ms = shouldJitter ? delay + Math.floor(delay * 1.2) : delay;
      process.stdout.write((i === 1 ? prefix : '') + color(ch));

      // adjust next tick by clearing and restarting (simple jitter simulation)
      if (shouldJitter) {
        clearInterval(interval);
        setTimeout(() => resolve(typing(text, opts)), ms);
      }
    }, delay);

    // Note: Above jitter method may be imperfect; keep deterministic timing for production.
    clearInterval(interval);

    (async () => {
      for (const ch of chars) {
        process.stdout.write(color(ch));
        const extra = Math.random() < jitter ? Math.floor(delay * 1.2) : 0;
        await new Promise((r) => setTimeout(r, delay + extra));
      }
      if (newline) process.stdout.write('\n');
      resolve();
    })();
  });
}

function addHistory(commandLine) {
  history.push(commandLine);
  // keep last 8 entries
  if (history.length > 8) history.shift();
}

function showHistoryIfAny() {
  if (!history.length) return;
  console.log(chalk.gray('\n  ── Command History (simulated) ──'));
  for (const item of history.slice(-8)) {
    console.log(chalk.dim(`   ${chalk.cyan('↳')} ${item}`));
  }
}

function showHelp() {
  const cmd = (name, desc) => {
    const left = COLORS.neonCyan(name.padEnd(14, ' '));
    const right = chalk.gray(`→ ${desc}`);
    return `  ${left} ${right}`;
  };

  console.log(headerBar());
  console.log(banner());
  console.log(chalk.gray('\n  ── COMMAND CONSOLE ──'));
  console.log(cmd('jivi', 'Show banner + status + available commands'));
  console.log(cmd('wifi', 'Scan and show WiFi networks (animated loading)'));
  console.log(cmd('system', 'Full system security audit (detailed report)'));
  console.log(cmd('clean', 'Clean temp/cache with realistic progress animation'));
  console.log(cmd('trace', 'Network trace with live typing effect simulation'));
  console.log(cmd('install <module>', 'Fake module installer (shadow/matrix easter eggs)'));
  console.log(cmd('modules', 'List all available modules + descriptions'));
  console.log(cmd('help', 'Show this help menu'));
  console.log(cmd('shadow', 'Easter egg: secret shadow animation'));
  console.log(cmd('matrix', 'Easter egg: green matrix rain'));

  console.log(chalk.gray('\n  Tips: try `jivi install shadow` or `jivi trace` ✨'));
}

function showDefault() {
  console.log(headerBar());
  console.log(banner());
  console.log(chalk.gray('\n  ── STATUS ──'));
  console.log(`  ${COLORS.neonGreen('✓')} Quantum shell online ${chalk.gray('•')} ${COLORS.neonCyan('low latency')}`);
  console.log(`  ${COLORS.neonPurple('✦')} Cyber security mesh ${chalk.gray('•')} ${COLORS.neonPink('nominal')}`);
  console.log(`  ${COLORS.neonCyan('⧗')} Vectors ready ${chalk.gray('•')} ${chalk.gray('awaiting command')}`);

  showHistoryIfAny();

  console.log(chalk.gray('\n  ── AVAILABLE COMMANDS ──'));
  console.log(`  ${COLORS.neonCyan('wifi')}      ${chalk.gray('→')} scan networks`);
  console.log(`  ${COLORS.neonCyan('system')}    ${chalk.gray('→')} security audit`);
  console.log(`  ${COLORS.neonCyan('clean')}     ${chalk.gray('→')} clean temp/cache`);
  console.log(`  ${COLORS.neonCyan('trace')}     ${chalk.gray('→')} network trace`);
  console.log(`  ${COLORS.neonCyan('install')}   ${chalk.gray('→')} fake module installer`);
  console.log(`  ${COLORS.neonCyan('modules')}   ${chalk.gray('→')} list modules`);
  console.log(`  ${COLORS.neonCyan('help')}      ${chalk.gray('→')} show help`);
  console.log(`  ${COLORS.neonCyan('shadow')}    ${chalk.gray('→')} easter egg`);
  console.log(`  ${COLORS.neonCyan('matrix')}    ${chalk.gray('→')} easter egg`);
}

async function cmdWifi() {
  console.log(headerBar());
  console.log(chalk.gray('  🔗 ' + COLORS.neonCyan('Scanning WiFi networks...')));

  const spinner = ora({
    text: chalk.cyan('WIFI SCAN') + ' ' + chalk.gray('•') + ' ' + chalk.magenta('handshaking'),
    color: 'cyan',
    spinner: 'dots',
  }).start();

  await new Promise((r) => setTimeout(r, 1400));
    spinner.text = chalk.magenta('Gathering beacons');

  await new Promise((r) => setTimeout(r, 900));
  spinner.stop();

  console.log(chalk.gray('\n  ── NETWORKS ──'));
  const networks = [
    { ssid: 'Home-Network-5G', signal: 'Excellent', channel: '36', enc: 'WPA3' },
    { ssid: 'Office-Secure', signal: 'Good', channel: '44', enc: 'WPA2' },
    { ssid: 'Neighbor-WiFi', signal: 'Weak', channel: '11', enc: 'WPA2' },
    { ssid: 'CyberCafe', signal: 'Fair', channel: '1', enc: 'WPA2' },
  ];

  for (const n of networks) {
    const sigColor = n.signal === 'Excellent' ? COLORS.neonGreen : n.signal === 'Good' ? COLORS.neonCyan : chalk.gray;
    console.log(`  • ${COLORS.neonPink(n.ssid.padEnd(18))} ${chalk.gray('CH')} ${chalk.cyan(n.channel)}  ${chalk.gray('ENC')} ${chalk.gray(n.enc)}  ${sigColor(n.signal)}`);
  }
  console.log(chalk.gray('\n  ✨ Tip: run `jivi trace` to visualize latency.'));
}

async function cmdShadow() {
  // Easter egg animation
  console.log(headerBar());
  const spinner = ora({
    text: chalk.magenta('Summoning the SHADOW PROTOCOL…'),
    color: 'magenta',
    spinner: 'bouncingBar',
  }).start();

  await new Promise((r) => setTimeout(r, 800));
  spinner.text = chalk.magenta('Encrypting footsteps');
  await new Promise((r) => setTimeout(r, 700));
  spinner.text = chalk.cyan('Painting silence');
  await new Promise((r) => setTimeout(r, 700));
  spinner.succeed(chalk.green('Shadow ready.'));

  const lines = [
    `${COLORS.neonPurple('⟡')} access granted: nocturne://local`,
    `${COLORS.neonCyan('⟡')} latency: ${chalk.green('0ms')}`,
    `${COLORS.neonPink('⟡')} threat model: ${chalk.yellow('calibrated')}`,
  ];
  for (const l of lines) {
    await typing(l, { delay: 14, color: chalk.white, prefix: '' });
  }
}

async function cmdMatrix() {
  console.log(headerBar());
  console.log(chalk.gray('  🟩 ' + COLORS.neonGreen('Initializing MATRIX RAIN…')));

  const rows = 18;
  const cols = 28;
  const symbols = 'abcdefghijklmnopqrstuvwxyz0123456789@$%#*+-/|'.split('');

  const start = Date.now();
  const durationMs = 2200;

  await new Promise((resolve) => {
    const interval = setInterval(() => {
      // clear screen region-ish
      process.stdout.write('\x1Bc');
      const lines = [];
      for (let r = 0; r < rows; r++) {
        let line = '';
        for (let c = 0; c < cols; c++) {
          const ch = symbols[Math.floor(Math.random() * symbols.length)];
          const bright = Math.random() < 0.22;
          line += bright ? chalk.cyan(ch) : chalk.green(ch);
        }
        lines.push(line);
      }
      console.log(lines.join('\n'));
      if (Date.now() - start > durationMs) {
        clearInterval(interval);
        resolve();
      }
    }, 110);
  });

  console.log(chalk.gray('\n  ' + COLORS.neonCyan('✓ Matrix synchronization complete')));
}

async function cmdSystem() {
  console.log(headerBar());

  const spinner = ora({
    text: chalk.cyan('Analyzing system security…'),
    color: 'cyan',
    spinner: 'line',
  }).start();

  const steps = [
    { t: 'Validating firewall rules', ms: 650 },
    { t: 'Scanning running processes', ms: 700 },
    { t: 'Checking auth policies', ms: 650 },
    { t: 'Detecting suspicious ports', ms: 750 },
    { t: 'Correlating with threat intelligence', ms: 800 },
  ];

  for (const s of steps) {
    spinner.text = chalk.magenta(s.t);
    await new Promise((r) => setTimeout(r, s.ms));
  }

  spinner.succeed(chalk.green('SECURITY AUDIT COMPLETE ✅'));

  // Detailed report
  console.log(chalk.gray('\n  ── SECURITY REPORT ──'));
  console.log(`  ${COLORS.neonGreen('✓')} Firewall: ${chalk.green('Active')}`);
  console.log(`  ${COLORS.neonCyan('✓')} Malware shield: ${chalk.green('Running')}`);
  console.log(`  ${COLORS.neonPurple('✓')} Uptime integrity: ${chalk.green('Stable')}`);
  console.log(`  ${COLORS.neonPink('•')} Suspicious processes: ${chalk.green('0')}`);
  console.log(`  ${COLORS.neonYellow('•')} Open ports: ${chalk.green('2 (expected)')}`);
  console.log(`  ${COLORS.neonCyan('•')} CVE detections: ${chalk.yellow('0 (patched)')}`);

  console.log(chalk.gray('\n  Recommendation: keep your modules updated 🔥'));
}

async function cmdClean() {
  console.log(headerBar());
  console.log(chalk.gray('  🧹 ' + COLORS.neonGreen('Preparing cleanup…')));

  const total = 100;
  const bar = new cliProgress.SingleBar({
    format: `${COLORS.neonCyan('{bar}')} {percentage}% | {value}/{total} | ${COLORS.neonPink('JIVI')}`,
    barCompleteChar: '█',
    barIncompleteChar: '░',
    hideCursor: true,
    etaBuffer: 100,
  }, cliProgress.Presets.shades_classic);

  bar.start(total, 0);

  const cleanupSteps = [
    { label: 'Temp files', weight: 0.28, ms: 650 },
    { label: 'Cache fragments', weight: 0.32, ms: 750 },
    { label: 'Logs & traces', weight: 0.25, ms: 620 },
    { label: 'Residual shadows', weight: 0.15, ms: 480 },
  ];

  let value = 0;
  for (const s of cleanupSteps) {
    const target = Math.round(total * (value / total) + total * s.weight);
    const start = value;
    const end = Math.min(total, target);

    const ticks = Math.max(8, Math.floor(s.ms / 60));
    for (let i = 1; i <= ticks; i++) {
      await new Promise((r) => setTimeout(r, Math.floor(s.ms / ticks)));
      value = start + Math.round((end - start) * (i / ticks));
      bar.update(Math.min(total, value), {
        label: s.label,
      });
    }
  }

  bar.update(total);
  bar.stop();

  console.log(chalk.gray('\n  ' + COLORS.neonGreen('✓ Cleanup complete')));
  console.log(`  ${COLORS.neonCyan('•')} Freed: ${chalk.green('1.8 GB')} ${chalk.gray('(simulated)')}`);
  console.log(`  ${COLORS.neonPurple('•')} Junk removed: ${chalk.yellow('42,113 files')} ${chalk.gray('(simulated)')}`);
}

async function cmdTrace() {
  console.log(headerBar());
  console.log(chalk.gray('  🌐 ' + COLORS.neonCyan('Booting tracer…')));

  const spinner = ora({
    text: chalk.cyan('Negotiating route'),
    color: 'cyan',
    spinner: 'dots',
  }).start();

  await new Promise((r) => setTimeout(r, 850));
  spinner.stop();

  const intro = chalk.magenta('Tracing route to google.com...');
  await typing(intro, { delay: 14, color: chalk.white });

  const hops = [
    { hop: 1, ip: '192.168.1.1', ms: '8ms', c: COLORS.neonCyan },
    { hop: 2, ip: '10.0.0.1', ms: '12ms', c: chalk.white },
    { hop: 3, ip: '172.16.0.45', ms: '10ms', c: COLORS.neonPurple },
    { hop: 4, ip: '203.0.113.9', ms: '21ms', c: COLORS.neonPink },
    { hop: 5, ip: '142.250.72.14', ms: '17ms', c: COLORS.neonGreen },
  ];

  for (const h of hops) {
    await typing(`  ${h.hop}. ${h.ip}     ${h.ms}`, { delay: 12, color: chalk.white, newline: true });
    // add slight pauses
    await new Promise((r) => setTimeout(r, 120));
  }

  await typing(`${COLORS.neonGreen('✓')} Trace complete`, { delay: 10, color: COLORS.neonGreen });
}

const MODULES = [
  { key: 'shadow', name: 'shadow', description: 'Stealth animation + nocturne installer vibe.' },
  { key: 'matrix', name: 'matrix', description: 'Green matrix rain and neon network illusions.' },
  { key: 'neon-ui', name: 'neon-ui', description: 'Fancy UI widgets for terminals (simulated).'} ,
  { key: 'ghost-pack', name: 'ghost-pack', description: 'Optional theme pack with spectral icons (simulated).'},
  { key: 'packet-sniffer', name: 'packet-sniffer', description: 'Fake packet sniffer for cyberpunk diagnostics (simulated).'},
];

function normalizeModuleKey(m) {
  return String(m || '').trim().toLowerCase();
}

async function cmdModules() {
  console.log(headerBar());
  console.log(chalk.gray('  📚 ' + COLORS.neonCyan('Available modules')));

  for (const m of MODULES) {
    console.log(`  • ${COLORS.neonPink(m.name.padEnd(14))} ${chalk.gray('→')} ${m.description}`);
  }
}

async function cmdInstall(moduleName) {
  const mod = normalizeModuleKey(moduleName);
  if (!mod) {
    console.log(chalk.red('✖ Missing module name. Usage: jivi install <module>'));
    console.log(chalk.gray('  Example: jivi install shadow'));
    return;
  }

  const known = MODULES.some((m) => m.key === mod);

  console.log(headerBar());
  const spinner = ora({
    text: chalk.cyan(`Installing ${mod}…`),
    color: 'cyan',
    spinner: 'arc',
  }).start();

  await new Promise((r) => setTimeout(r, 600));
  spinner.text = chalk.magenta('Resolving dependencies');
  await new Promise((r) => setTimeout(r, 650));
  spinner.text = chalk.magenta('Decrypting payload');
  await new Promise((r) => setTimeout(r, 700));
  spinner.text = chalk.green('Finalizing');
  await new Promise((r) => setTimeout(r, 600));

  spinner.succeed(chalk.green(`✓ Installed ${mod} (simulated)`));

  if (mod === 'shadow') {
    await cmdShadow();
  } else if (mod === 'matrix') {
    await cmdMatrix();
  } else {
    console.log(chalk.gray('\n  ' + COLORS.neonCyan('Loading module hooks…')));
    const s = ora({ text: chalk.cyan('Linking') + ' ••', color: 'cyan', spinner: 'dots' }).start();
    await new Promise((r) => setTimeout(r, 700));
    s.succeed(chalk.magenta('Hooks ready ✨'));
  }

  if (!known) {
    console.log(chalk.yellow('\n  ⚠ Note: module not in the built-in list; installation was still simulated.'));
  }
}

function unknownCommand(cmd) {
  console.log(headerBar());
  console.log(chalk.magenta('✖ Unknown command.')); 
  console.log(`  ${chalk.gray('You tried:')} ${chalk.cyan(cmd)}`);
  console.log(chalk.gray('  Try: ') + chalk.cyan('jivi help'));
}

async function main() {
  const args = process.argv.slice(2);
  const command = (args[0] || '').trim();

  // If user runs without args
  if (!command) {
    addHistory('jivi');
    showDefault();
    return;
  }

  const commandLine = ['jivi', ...args].join(' ');
  addHistory(commandLine);

  switch (command) {
    case 'help':
      showHelp();
      break;
    case 'wifi':
      await cmdWifi();
      break;
    case 'system':
      await cmdSystem();
      break;
    case 'clean':
      await cmdClean();
      break;
    case 'trace':
      await cmdTrace();
      break;
    case 'install':
      await cmdInstall(args[1]);
      break;
    case 'modules':
      await cmdModules();
      break;
    case 'shadow':
      await cmdShadow();
      break;
    case 'matrix':
      await cmdMatrix();
      break;
    case 'jivi':
      showDefault();
      break;
    default:
      unknownCommand(command);
      break;
  }
}

main().catch((err) => {
  console.error(chalk.magenta('✖ Fatal error in JIVI CLI'));
  console.error(chalk.gray(err && err.stack ? err.stack : String(err)));
  process.exitCode = 1;
});

