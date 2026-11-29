import { readFileSync } from 'node:fs';
import postcss from 'postcss';

const css = readFileSync(new URL('../theme.css', import.meta.url), 'utf8');
const ast = postcss.parse(css);
const expected = ['.markdown-rendered', '.markdown-source-view.mod-cm6', '.bases-thead'];
for (const token of expected) if (!css.includes(token)) throw new Error(`Missing integrated styles: ${token}`);
for (const selector of ['.theme-dark', '.theme-light']) if (!css.includes(selector)) throw new Error(`Missing palette: ${selector}`);
console.log(`CSS parsed: ${ast.nodes.length} top-level rules, ${css.length} characters.`);
