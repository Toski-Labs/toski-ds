/**
 * Leva o Toski DS para o app Pawta (pasta ../../mobile/PetHealthTracker):
 *   - build/json/app-tokens.<tema>.json → docs/design/assets/tokens/tokens.json (lido pelos testes do app)
 *   - icons/svg/*.svg (os que têm nome no app) → docs/design/assets/svg/icons/<nome>.svg
 *   - products/<tema>/ (ícone, camadas e mascotes) → docs/design/assets/products/<nome-no-app>.<ext>
 *   - assets/ da Toski Labs que o app usa (BRAND_ASSETS: o selo icone-caramelo.svg) → docs/design/assets/svg/<arquivo>,
 *     sem o bloco <metadata> (manifesto C2PA), como o app guarda
 *
 *   npm run sync:app                           → tema pawta, app em ../../mobile/PetHealthTracker
 *   npm run sync:app -- /caminho/do/app        → outro caminho
 *   npm run sync:app -- --theme koti /caminho  → outro tema (pawta | koti)
 *   npm run sync:app -- --out /pasta/temp      → escreve numa pasta qualquer (cria o que faltar), sem tocar no app
 *   npm run sync:app -- --check                → só confere, sem escrever (exit 1 se algo estiver diferente)
 *
 * Depois de mudar ícones, rode no app: python3 scripts/generate-icon-paths.py
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { iconEntries, themeIds, themes } from '../src/tokens/index';
import { renamedThemeMessage } from '../src/renamed';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const check = args.includes('--check');
const flag = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const themeId = flag('--theme') ?? 'pawta';
const renamed = renamedThemeMessage(themeId);
if (renamed) {
  console.error(`✗ ${renamed}`);
  process.exit(1);
}
if (!themeIds.includes(themeId)) {
  console.error(`✗ Tema desconhecido: ${themeId}. Temas: ${themeIds.join(', ')}`);
  process.exit(1);
}
const out = flag('--out');
const valueOf = new Set([flag('--theme'), out]);
const positional = args.find((a) => !a.startsWith('--') && !valueOf.has(a));
const appRoot = resolve(root, out ?? positional ?? (themeId === 'pawta' ? '../../mobile/PetHealthTracker' : `../../mobile/${themes[themeId].name}`));

/** Assets da marca Toski Labs (pasta assets/) que o app usa, valem para qualquer tema. */
const BRAND_ASSETS = ['icone-caramelo.svg'];

/** Tira o bloco <metadata> (manifesto C2PA) e o namespace dele: o app guarda o SVG sem eles. */
const withoutMetadata = (svg: Buffer) =>
  Buffer.from(
    svg
      .toString('utf8')
      .replace(/<metadata>[\s\S]*?<\/metadata>/g, '')
      .replace(/ xmlns:c2pa="[^"]*"/g, ''),
  );

const theme = themes[themeId];
const pairs: [string, string, ((b: Buffer) => Buffer)?][] = [
  [join(root, `build/json/app-tokens.${themeId}.json`), join(appRoot, 'docs/design/assets/tokens/tokens.json')],
  ...iconEntries
    .filter((i) => i.mobile)
    .map((i): [string, string] => [
      join(root, 'icons/svg', `${i.id}.svg`),
      join(appRoot, 'docs/design/assets/svg/icons', `${i.mobile}.svg`),
    ]),
  ...theme.assets.map((a): [string, string] => [
    join(root, 'products', themeId, a.file),
    join(appRoot, 'docs/design/assets/products', `${a.mobile}${extname(a.file)}`),
  ]),
  ...BRAND_ASSETS.map((file): [string, string, (b: Buffer) => Buffer] => [
    join(root, 'assets', file),
    join(appRoot, 'docs/design/assets/svg', file),
    withoutMetadata,
  ]),
];

const iconDir = join(appRoot, 'docs/design/assets/svg/icons');
if (out && !check) mkdirSync(iconDir, { recursive: true });
if (!existsSync(iconDir) && !(out && check)) {
  console.error(`✗ Pasta do app não encontrada: ${iconDir}`);
  process.exit(1);
}

let different = 0;
let iconsChanged = false;
for (const [from, to, transform] of pairs) {
  const source = transform ? transform(readFileSync(from)) : readFileSync(from);
  const current = existsSync(to) ? readFileSync(to) : null;
  if (current && current.equals(source)) continue;
  different++;
  if (to.startsWith(iconDir)) iconsChanged = true;
  if (check) console.error(`✗ diferente: ${to}`);
  else {
    mkdirSync(dirname(to), { recursive: true });
    writeFileSync(to, source);
    console.log(`→ ${to}`);
  }
}

// Ícones que o app tem e o DS não
const known = new Set(iconEntries.filter((i) => i.mobile).map((i) => `${i.mobile}.svg`));
const extras = out ? [] : readdirSync(iconDir).filter((f) => f.endsWith('.svg') && !known.has(f));
if (extras.length) {
  console.error(`✗ O app tem ícones que o DS não tem: ${extras.join(', ')}. Adicione-os em icons/ no DS.`);
  different++;
}

if (different === 0) console.log(`✓ O app está igual ao Toski DS (tema ${theme.name}: tokens, ícones e mascotes).`);
else if (check) {
  console.error('Rode: npm run sync:app');
  process.exit(1);
} else if (iconsChanged) {
  console.log('Ícones mudaram: rode no app  python3 scripts/generate-icon-paths.py');
}
if (extras.length) process.exit(1);
