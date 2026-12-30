// Single-command Full-Stack launcher: starts Node/SQLite API (4000) + Vite Frontend (5173)
import { spawn } from 'node:child_process';

const isWin = process.platform === 'win32';
const npmBin = isWin ? 'npm.cmd' : 'npm';

const api = spawn(process.execPath, ['server/index.js'], { stdio: 'inherit' });
const web = spawn(npmBin, ['run', 'dev'], { stdio: 'inherit', shell: isWin });

function shutdown() {
  api.kill('SIGTERM');
  web.kill('SIGTERM');
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
api.on('exit', (code) => {
  if (code && code !== 0) {
    console.error(`[API] exited with code ${code}`);
  }
});
web.on('exit', (code) => {
  if (code && code !== 0) {
    console.error(`[WEB] exited with code ${code}`);
  }
});
