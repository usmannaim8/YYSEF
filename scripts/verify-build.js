import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const filesToCheck = [
  'server.js',
  'db.js',
  'routes/api.js',
  'lib/domain.js',
  'public/js/mediaConfig.js',
  'public/js/app.js',
];

for (const file of filesToCheck) {
  if (!fs.existsSync(file)) {
    throw new Error(`Missing required file: ${file}`);
  }
  execSync(`node --check ${file}`, { stdio: 'inherit' });
}

const distDir = path.resolve('dist');
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });
fs.cpSync(path.resolve('public'), path.join(distDir, 'public'), { recursive: true });
if (fs.existsSync('src/assets')) {
  fs.cpSync(path.resolve('src/assets'), path.join(distDir, 'src/assets'), { recursive: true });
}

console.log('Build verification succeeded for YYSEF NIGERIA LIMITED.');
