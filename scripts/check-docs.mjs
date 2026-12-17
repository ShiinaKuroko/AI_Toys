import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const errors = [];
const IGNORED_DIRS = new Set(['.git', 'node_modules', 'dist', 'dist-ssr', '.scratch', '.vite', 'coverage']);

function walkMarkdown(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      out.push(...walkMarkdown(path.join(dir, entry.name)));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

function stripCode(markdown) {
  return markdown
    .replace(/^([`~]{3,})[^\n]*\n[\s\S]*?^\1\s*$/gm, '')
    .replace(/`[^`\n]*`/g, '');
}

function extractLinks(markdown) {
  const links = [];
  const re = /!?\[[^\]]*\]\(\s*(?:<([^>]+)>|([^)\s]+))(?:\s+"[^"]*")?\s*\)/g;
  const text = stripCode(markdown);
  let match;
  while ((match = re.exec(text))) links.push(match[1] ?? match[2]);
  return links;
}

function isExternal(target) {
  return /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(target);
}

// 1) Every domain document directly under docs/ except README.md must be registered in docs/README.md.
const docsDir = path.join(root, 'docs');
const indexPath = path.join(docsDir, 'README.md');
const indexText = fs.readFileSync(indexPath, 'utf8');
const indexLinks = new Set(extractLinks(indexText));
const topDocs = fs.readdirSync(docsDir, { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'README.md')
  .map((entry) => entry.name)
  .sort();
for (const name of topDocs) {
  if (!indexLinks.has(name) && !indexLinks.has('./' + name)) {
    errors.push('docs/README.md 未登记文档：docs/' + name);
  }
}
for (const required of ['decisions/', 'decisions/0001-repository-layout.md', 'reference/toy-sdk-abilities.md', 'reference/toy-cli.md']) {
  if (![...indexLinks].some((link) => link === required || link === './' + required)) {
    errors.push('docs/README.md 未登记归档入口：' + required);
  }
}

// 2) All relative Markdown links resolve to existing files/directories.
const mdFiles = walkMarkdown(root).sort();
let linkCount = 0;
for (const file of mdFiles) {
  const relFile = path.relative(root, file).split(path.sep).join('/');
  const text = fs.readFileSync(file, 'utf8');
  for (const rawTarget of extractLinks(text)) {
    const target = rawTarget.trim();
    if (!target || isExternal(target)) continue;
    const clean = decodeURI(target.split('#')[0].split('?')[0]);
    if (!clean) continue;
    const resolved = path.resolve(path.dirname(file), clean);
    linkCount++;
    if (!fs.existsSync(resolved)) {
      errors.push('相对链接失效：' + relFile + ' -> ' + rawTarget);
    }
  }
}

// 3) Asset bundle naming: all paths under assets/ must be ASCII lowercase kebab-case (README.md/manifest.json allowed).
const assetsDir = path.join(root, 'assets');
const dirPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const filePattern = /^(?:README\.md|manifest\.json|[a-z0-9]+(?:-[a-z0-9]+)*\.[a-z0-9]+)$/;
let assetFiles = 0;
function checkAssetTree(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = path.relative(root, path.join(dir, entry.name)).split(path.sep).join('/');
    if (entry.isDirectory()) {
      if (!dirPattern.test(entry.name)) errors.push('资产目录名未使用英文 kebab-case：' + rel);
      checkAssetTree(path.join(dir, entry.name));
    } else if (entry.isFile()) {
      assetFiles++;
      if (!filePattern.test(entry.name)) errors.push('资产文件名未使用英文 kebab-case：' + rel);
    }
  }
}
if (fs.existsSync(assetsDir)) checkAssetTree(assetsDir);

// 4) Project skills: five expected kebab-case skills with required frontmatter fields.
const expectedSkills = ['dev-guide', 'toy-sdk', 'toy-deploy', 'asset-management', 'docs-maintenance'];
for (const name of expectedSkills) {
  const skillFile = path.join(root, '.agents', 'skills', name, 'SKILL.md');
  if (!fs.existsSync(skillFile)) {
    errors.push('缺少项目 Skill：.agents/skills/' + name + '/SKILL.md');
    continue;
  }
  const skillText = fs.readFileSync(skillFile, 'utf8');
  const front = /^---\r?\n([\s\S]*?)\r?\n---/.exec(skillText);
  if (!front) { errors.push('Skill 缺少 frontmatter：' + name); continue; }
  if (!new RegExp('^name:\\s*' + name + '\\s*$', 'm').test(front[1])) errors.push('Skill name 不匹配目录名：' + name);
  if (!/^description:\s*\S/m.test(front[1])) errors.push('Skill 缺少 description：' + name);
}

console.log('docs 根目录文档：' + topDocs.length + ' 篇（不含索引 README.md）');
console.log('Markdown 文件：' + mdFiles.length + ' 个；已校验相对链接：' + linkCount + ' 条');
console.log('资产区文件：' + assetFiles + ' 个；项目 Skill：' + expectedSkills.length + ' 个');
if (errors.length > 0) {
  console.error('\n发现 ' + errors.length + ' 个问题：');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}
console.log('check:docs 通过');
