import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);

let port = '3000';
let host = '0.0.0.0';

for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '-p' || arg === '--port') {
    if (args[i + 1] && !args[i + 1].startsWith('-')) {
      port = args[i + 1];
      i += 1;
    }
  } else if (arg.startsWith('--port=')) {
    const value = arg.slice('--port='.length).trim();
    if (value) port = value;
  } else if (arg === '-H' || arg === '--host' || arg === '--hostname') {
    if (args[i + 1] && !args[i + 1].startsWith('-')) {
      host = args[i + 1];
      i += 1;
    } else {
      host = '0.0.0.0';
    }
  } else if (arg.startsWith('--host=')) {
    const value = arg.slice('--host='.length).trim();
    if (value) host = value;
  } else if (arg.startsWith('--hostname=')) {
    const value = arg.slice('--hostname='.length).trim();
    if (value) host = value;
  }
}

function resolveWritableDevDistDir() {
  const candidates = ['.next-dev'];
  if (typeof process.getuid === 'function') {
    candidates.push(`.next-dev-${process.getuid()}`);
  }
  candidates.push(`.next-dev-runtime`);

  for (const candidate of candidates) {
    const absPath = path.resolve(process.cwd(), candidate);
    try {
      if (!fs.existsSync(absPath)) {
        fs.mkdirSync(absPath, { recursive: true });
      }
      fs.accessSync(absPath, fs.constants.R_OK | fs.constants.W_OK);
      const devDir = path.join(absPath, 'dev');
      if (fs.existsSync(devDir)) {
        fs.accessSync(devDir, fs.constants.R_OK | fs.constants.W_OK);
      }
      return candidate;
    } catch {
      // Try next writable candidate if directory is owned by another UID
    }
  }

  return '.next-dev';
}

const nextBin = path.resolve(process.cwd(), 'node_modules/next/dist/bin/next');
const devDistDir = resolveWritableDevDistDir();

const env = {
  ...process.env,
  NODE_ENV: 'development',
  NEXT_DEV_DIST_DIR: devDistDir,
  NEXT_TELEMETRY_DISABLED: '1',
};
delete env.PORT;

const child = spawn(
  process.execPath,
  [nextBin, 'dev', '-p', port, '-H', host],
  {
    stdio: 'inherit',
    env,
  },
);

function forwardSignal(signal) {
  if (!child.killed) {
    child.kill(signal);
  }
}

process.on('SIGINT', () => forwardSignal('SIGINT'));
process.on('SIGTERM', () => forwardSignal('SIGTERM'));

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
