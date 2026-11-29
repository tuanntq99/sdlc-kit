// Structural checks for the plugin: manifests parse, every skill and command
// has the frontmatter Claude Code needs, templates are valid, hooks reference
// files that exist. Exit 1 with a list of problems, else print "lint ok".
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const json = (rel) => {
  try { return JSON.parse(readFileSync(join(root, rel), 'utf8')); } catch (e) { problems.push(`${rel}: ${e.message}`); return null; }
};
const frontmatter = (rel) => {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(join(root, rel), 'utf8'));
  if (!m) { problems.push(`${rel}: missing frontmatter`); return {}; }
  return Object.fromEntries(m[1].split(/\r?\n/).map((l) => l.match(/^(\w[\w-]*):\s*(.*)$/)).filter(Boolean).map((x) => [x[1], x[2]]));
};

const plugin = json('.claude-plugin/plugin.json');
const market = json('.claude-plugin/marketplace.json');
if (plugin && market) {
  const entry = market.plugins?.find((p) => p.name === plugin.name);
  if (!entry) problems.push('marketplace.json: no entry for plugin name');
  else if (entry.version !== plugin.version) problems.push('marketplace.json: version differs from plugin.json');
}
const pkg = json('package.json');
if (pkg && plugin && pkg.version !== plugin.version) problems.push('package.json: version differs from plugin.json');

for (const dir of readdirSync(join(root, 'skills'))) {
  const rel = `skills/${dir}/SKILL.md`;
  if (!existsSync(join(root, rel))) { problems.push(`${rel}: missing`); continue; }
  const fm = frontmatter(rel);
  if (fm.name !== dir) problems.push(`${rel}: name "${fm.name}" must equal folder "${dir}"`);
  if (!fm.description || fm.description.length < 40) problems.push(`${rel}: description too short`);
}
for (const f of readdirSync(join(root, 'commands'))) {
  if (!frontmatter(`commands/${f}`).description) problems.push(`commands/${f}: missing description`);
}

const hooks = json('hooks/hooks.json');
for (const groups of Object.values(hooks?.hooks || {})) {
  for (const g of groups) for (const h of g.hooks) {
    const m = /\$\{CLAUDE_PLUGIN_ROOT\}\/([^"]+)/.exec(h.command);
    if (!m || !existsSync(join(root, m[1]))) problems.push(`hooks.json: missing script for "${h.command}"`);
  }
}

const state = json('templates/state.json');
if (state) {
  for (const k of ['version', 'project', 'sourceGlobs', 'artifacts']) if (!(k in state)) problems.push(`templates/state.json: missing ${k}`);
  if (!('feature' in state)) problems.push('templates/state.json: missing feature');
  if (typeof state.localOnly !== 'boolean') problems.push('templates/state.json: localOnly must be true or false');
}
for (const t of ['STATUS.md', 'ROADMAP.md', 'ARCHITECTURE.md', 'DESIGN.md', 'RELEASE.md', 'RUNBOOK.md', 'CLAUDE-snippet.md', 'REPORT.md', 'REVIEW-TRIAGE.md']) {
  if (!existsSync(join(root, 'templates', t)) || !statSync(join(root, 'templates', t)).size) problems.push(`templates/${t}: missing or empty`);
}

// Antigravity loads rules/AGENTS.md from the plugin and truncates rule files over 24,000 bytes.
const rules = join(root, 'rules', 'AGENTS.md');
if (!existsSync(rules)) problems.push('rules/AGENTS.md: missing (Antigravity rules)');
else if (statSync(rules).size > 24000) problems.push('rules/AGENTS.md: over the 24,000-byte Antigravity limit');

if (problems.length) { console.error(problems.map((p) => `✗ ${p}`).join('\n')); process.exit(1); }
console.log('lint ok');
