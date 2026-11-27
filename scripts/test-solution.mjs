// Runs the reference tests against solution/ (the fixed app). Cross-platform, no extra dependencies.
import { spawnSync } from 'node:child_process';
const r = spawnSync('npx', ['playwright', 'test', ...process.argv.slice(2)], { stdio: 'inherit', shell: true, env: { ...process.env, APP_DIR: 'solution' } });
process.exit(r.status ?? 1);
