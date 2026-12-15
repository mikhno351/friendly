import fs from 'node:fs';
import path from 'node:path';

import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const packagePath = path.resolve(__dirname, '../package.json');

const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf-8'));

const match = packageJson.version.match(/^(\d+)\.(\d+)\.(\d+)(-.*)?$/);

if (!match) {
    throw new Error(`Invalid version: ${packageJson.version}`);
}

const [, major, minor, patch, prerelease = ''] = match;

packageJson.version = `${major}.${minor}.${Number(patch) + 1}${prerelease}`;

fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n');

console.log(`Version updated: ${packageJson.version}`);