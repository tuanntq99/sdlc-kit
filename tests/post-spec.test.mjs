import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const HOOK = join(root, 'hooks', 'post-spec-approved.mjs');

const APPROVED = '# Login\n\n- Ngày: 2026-11-20\n- Trạng thái: **Đã duyệt**\n';
const DRAFT = '# Login\n\n- Trạng thái: Bản nháp\n';

function project({ state, specRel = 'docs/specs/2026-11-20-login-design.md', spec = APPROVED } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'sdlc-post-'));
  if (state !== undefined) {
    mkdirSync(join(dir, 'docs', 'sdlc'), { recursive: true });
    writeFileSync(join(dir, 'docs', 'sdlc', 'state.json'), typeof state === 'string' ? state : JSON.stringify(state));
  }
  if (spec !== null) {
    mkdirSync(dirname(join(dir, specRel)), { recursive: true });
    writeFileSync(join(dir, specRel), spec);
  }
  return { dir, specPath: join(dir, specRel) };
}

const st = (design = 'todo', extra = {}) => ({
  version: 1, project: {}, sourceGlobs: ['src/**'], artifacts: [],
  feature: { id: 'v0.2-login', steps: { requirements: 'in-progress', design }, spec: null, fastPath: null, ...extra },
});

function run(input) {
  const r = spawnSync(process.execPath, [HOOK], { input: JSON.stringify(input), encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  return r.stdout.trim();
}
const ev = (cwd, file, session = randomUUID(), tool = 'Write') => ({
  session_id: session, cwd, hook_event_name: 'PostToolUse', tool_name: tool, tool_input: { file_path: file },
});

test('approved spec + design todo -> nudge to step 3 before writing-plans', () => {
  const { dir, specPath } = project({ state: st() });
  const json = JSON.parse(run(ev(dir, specPath)));
  assert.equal(json.hookSpecificOutput.hookEventName, 'PostToolUse');
  const text = json.hookSpecificOutput.additionalContext;
  assert.match(text, /sdlc-whiteboard/);
  assert.match(text, /sdlc-ui-design/);
  assert.match(text, /writing-plans/);
  assert.ok(!JSON.stringify(json).includes('decision'));
  rmSync(dir, { recursive: true, force: true });
});

test('nudges only once per session and feature', () => {
  const { dir, specPath } = project({ state: st() });
  const s = randomUUID();
  assert.notEqual(run(ev(dir, specPath, s)), '');
  assert.equal(run(ev(dir, specPath, s, 'Edit')), '');
  rmSync(dir, { recursive: true, force: true });
});

test('draft spec -> no output', () => {
  const { dir, specPath } = project({ state: st(), spec: DRAFT });
  assert.equal(run(ev(dir, specPath)), '');
  rmSync(dir, { recursive: true, force: true });
});

for (const design of ['done', 'n/a', 'approved']) {
  test(`design ${design} -> no output`, () => {
    const { dir, specPath } = project({ state: st(design) });
    assert.equal(run(ev(dir, specPath)), '');
    rmSync(dir, { recursive: true, force: true });
  });
}

test('design in-progress still nudges', () => {
  const { dir, specPath } = project({ state: st('in-progress') });
  assert.notEqual(run(ev(dir, specPath)), '');
  rmSync(dir, { recursive: true, force: true });
});

test('fast path -> no output', () => {
  const { dir, specPath } = project({ state: st('todo', { fastPath: 'hotfix' }) });
  assert.equal(run(ev(dir, specPath)), '');
  rmSync(dir, { recursive: true, force: true });
});

test('file named by feature.spec outside docs/specs is recognised', () => {
  const rel = 'notes/login.md';
  const { dir, specPath } = project({ state: st('todo', { spec: rel }), specRel: rel });
  assert.notEqual(run(ev(dir, specPath)), '');
  rmSync(dir, { recursive: true, force: true });
});

test('non-spec markdown with approved line -> no output', () => {
  const rel = 'docs/notes/meeting.md';
  const { dir, specPath } = project({ state: st(), specRel: rel });
  assert.equal(run(ev(dir, specPath)), '');
  rmSync(dir, { recursive: true, force: true });
});

test('superpowers spec path docs/superpowers/specs is recognised', () => {
  const { dir, specPath } = project({ state: st(), specRel: 'docs/superpowers/specs/2026-11-20-x-design.md' });
  assert.notEqual(run(ev(dir, specPath)), '');
  rmSync(dir, { recursive: true, force: true });
});

test('Windows backslash path is recognised', () => {
  const { dir, specPath } = project({ state: st() });
  assert.notEqual(run(ev(dir, specPath.replace(/\//g, '\\'))), '');
  rmSync(dir, { recursive: true, force: true });
});

test('no state / malformed state / garbage stdin -> no output, exit 0', () => {
  const a = project({});
  assert.equal(run(ev(a.dir, a.specPath)), '');
  const b = project({ state: '{oops' });
  assert.equal(run(ev(b.dir, b.specPath)), '');
  const r = spawnSync(process.execPath, [HOOK], { input: 'garbage', encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.equal(r.stdout.trim(), '');
  rmSync(a.dir, { recursive: true, force: true });
  rmSync(b.dir, { recursive: true, force: true });
});

test('no active feature -> still nudges (design status unknown)', () => {
  const s = st(); s.feature = null;
  const { dir, specPath } = project({ state: s });
  assert.notEqual(run(ev(dir, specPath)), '');
  rmSync(dir, { recursive: true, force: true });
});
