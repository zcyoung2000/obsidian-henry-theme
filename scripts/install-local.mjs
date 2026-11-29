import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const vault = process.env.OBSIDIAN_VAULT;
if (!vault) throw new Error('Set OBSIDIAN_VAULT to the intended vault before installing.');
if (!existsSync(path.join(vault, '.obsidian'))) throw new Error(`Not an Obsidian vault: ${vault}`);

const target = path.join(vault, '.obsidian/themes/Henry');
mkdirSync(target, { recursive: true });
cpSync(path.join(root, 'theme.css'), path.join(target, 'theme.css'));
cpSync(path.join(root, 'manifest.json'), path.join(target, 'manifest.json'));
console.log(`Installed Henry theme to ${target}`);
