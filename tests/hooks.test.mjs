import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SESSION = join(root, 'hooks', 'session-start.mjs');
const PRE = join(root, 'hooks', 'pre-edit-warn.mjs');

function project(state) {
  const dir = mkdtempSync(join(tmpdir(), 'sdlc-proj-'));
  if (state !== undefined) {
    mkdirSync(join(dir, 'docs', 'sdlc'), { recursive: true });
    writeFileSync(join(dir, 'docs', 'sdlc', 'state.json'),
      typeof state === 'string' ? state : JSON.stringify(state));
  }
  return dir;
}

function run(script, input) {
  const r = spawnSync(process.execPath, [script], { input: JSON.stringify(input), encoding: 'utf8' });
  assert.equal(r.status, 0, `exit code 0 expected, stderr: ${r.stderr}`);
  return r.stdout.trim();
}

const baseState = (over = {}) => ({
  version: 1,
  project: { phase1: 'done', architecture: 'in-progress', operate: 'todo' },
  sourceGlobs: ['src/**'],
  feature: {
    id: 'v0.1-login',
    steps: { requirements: 'todo', design: 'todo', build: 'todo', test: 'todo', release: 'todo' },
    spec: null, plan: null, fastPath: null,
    ...over,
  },
  artifacts: [],
});

const edit = (cwd, file, session = randomUUID()) => ({
  session_id: session, cwd, hook_event_name: 'PreToolUse', tool_name: 'Edit',
  tool_input: { file_path: file },
});

test('session-start: no state file -> no output', () => {
  const dir = project();
  assert.equal(run(SESSION, { session_id: 's', cwd: dir }), '');
  rmSync(dir, { recursive: true, force: true });
});

test('session-start: malformed state -> no output', () => {
  const dir = project('{not json');
  assert.equal(run(SESSION, { session_id: 's', cwd: dir }), '');
  rmSync(dir, { recursive: true, force: true });
});

test('session-start: state -> additionalContext with feature id', () => {
  const dir = project(baseState());
  const out = JSON.parse(run(SESSION, { session_id: 's', cwd: dir }));
  assert.equal(out.hookSpecificOutput.hookEventName, 'SessionStart');
  assert.match(out.hookSpecificOutput.additionalContext, /v0\.1-login/);
  assert.ok(out.hookSpecificOutput.additionalContext.split('\n').length <= 10);
  rmSync(dir, { recursive: true, force: true });
});

test('session-start: localOnly state -> summary says keep everything local', () => {
  const dir = project({ ...baseState(), localOnly: true });
  const ctx = JSON.parse(run(SESSION, { session_id: 's', cwd: dir })).hookSpecificOutput.additionalContext;
  assert.match(ctx, /local-only/);
  assert.match(ctx, /claude\.ai/);
  assert.ok(ctx.split('\n').length <= 10);
  rmSync(dir, { recursive: true, force: true });
});

test('session-start: no localOnly flag -> no local-only line', () => {
  const dir = project(baseState());
  const ctx = JSON.parse(run(SESSION, { session_id: 's', cwd: dir })).hookSpecificOutput.additionalContext;
  assert.doesNotMatch(ctx, /local-only/);
  rmSync(dir, { recursive: true, force: true });
});

test('session-start: garbage stdin -> no output, exit 0', () => {
  const r = spawnSync(process.execPath, [SESSION], { input: 'xx', encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.equal(r.stdout.trim(), '');
});

test('pre-edit: source file without approved spec warns once, never denies', () => {
  const dir = project(baseState());
  const session = randomUUID();
  const out = run(PRE, edit(dir, join(dir, 'src', 'a.ts'), session));
  const json = JSON.parse(out);
  assert.equal(json.hookSpecificOutput.hookEventName, 'PreToolUse');
  assert.match(json.hookSpecificOutput.additionalContext, /v0\.1-login/);
  assert.ok(!out.includes('permissionDecision'));
  assert.equal(run(PRE, edit(dir, join(dir, 'src', 'b.ts'), session)), '');
  rmSync(dir, { recursive: true, force: true });
});

test('pre-edit: Windows backslash path is matched', () => {
  const dir = project(baseState());
  const winPath = `${dir}\\src\\deep\\a.ts`.replace(/\//g, '\\');
  assert.notEqual(run(PRE, edit(dir, winPath)), '');
  rmSync(dir, { recursive: true, force: true });
});

test('pre-edit: relative path is resolved against cwd', () => {
  const dir = project(baseState());
  assert.notEqual(run(PRE, edit(dir, 'src/a.ts')), '');
  rmSync(dir, { recursive: true, force: true });
});

test('pre-edit: non-source path -> no output', () => {
  const dir = project(baseState());
  assert.equal(run(PRE, edit(dir, join(dir, 'docs', 'x.md'))), '');
  rmSync(dir, { recursive: true, force: true });
});

test('pre-edit: path outside project -> no output', () => {
  const dir = project(baseState());
  assert.equal(run(PRE, edit(dir, join(tmpdir(), 'elsewhere', 'src', 'a.ts'))), '');
  rmSync(dir, { recursive: true, force: true });
});

for (const status of ['approved', 'done', 'n/a']) {
  test(`pre-edit: requirements ${status} -> no output`, () => {
    const dir = project(baseState({ steps: { requirements: status } }));
    assert.equal(run(PRE, edit(dir, join(dir, 'src', 'a.ts'))), '');
    rmSync(dir, { recursive: true, force: true });
  });
}

test('pre-edit: fastPath set -> no output', () => {
  const dir = project(baseState({ fastPath: 'sửa lỗi chính tả' }));
  assert.equal(run(PRE, edit(dir, join(dir, 'src', 'a.ts'))), '');
  rmSync(dir, { recursive: true, force: true });
});

test('pre-edit: no feature -> no output', () => {
  const s = baseState(); delete s.feature;
  const dir = project(s);
  assert.equal(run(PRE, edit(dir, join(dir, 'src', 'a.ts'))), '');
  rmSync(dir, { recursive: true, force: true });
});

test('pre-edit: NotebookEdit notebook_path is checked', () => {
  const dir = project(baseState());
  const input = { session_id: randomUUID(), cwd: dir, tool_name: 'NotebookEdit',
    tool_input: { notebook_path: join(dir, 'src', 'n.ipynb') } };
  assert.notEqual(run(PRE, input), '');
  rmSync(dir, { recursive: true, force: true });
});

test('pre-edit: malformed state / garbage stdin -> no output, exit 0', () => {
  const dir = project('[[[');
  assert.equal(run(PRE, edit(dir, join(dir, 'src', 'a.ts'))), '');
  const r = spawnSync(process.execPath, [PRE], { input: '', encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.equal(r.stdout.trim(), '');
  rmSync(dir, { recursive: true, force: true });
});
