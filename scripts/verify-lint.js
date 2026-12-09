import { execSync } from 'node:child_process';

const filesToLint = [
  'server.js',
  'db.js',
  'routes/api.js',
  'lib/domain.js',
  'lib/domain.test.js',
  'public/js/mediaConfig.js',
  'public/js/app.js',
];

for (const file of filesToLint) {
  execSync(`node --check ${file}`, { stdio: 'inherit' });
}

console.log('Syntax check passed for all backend and frontend JavaScript modules.');
