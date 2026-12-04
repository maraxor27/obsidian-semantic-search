import { execSync } from 'child_process';
import { readFileSync } from 'fs';

const manifest = JSON.parse(readFileSync('manifest.json', 'utf8'));
const version = manifest.version;
const out = `semantic-search-${version}.zip`;

execSync(`zip -r "${out}" main.js manifest.json styles.css`, { stdio: 'inherit' });

console.log(`Created ${out}`);
