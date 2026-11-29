// Hooks receive Antigravity (Gemini) payloads when the plugin is installed with
// `agy plugin install`: camelCase fields, toolCall.args, and a different output
// contract (injectSteps / decision). These tests pin that contract.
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
const POST = join(root, 'hooks', 'post-spec-approved.mjs');

const state = (steps = {}, extra = {}) => ({
  version: 1, project: { phase1: 'done' }, sourceGlobs: ['src/**'], artifacts: [],
  feature: {
    id: 'v0.3-cart',
    steps: { requirements: 'todo', design: 'todo', build: 'todo', test: 'todo', release: 'todo', ...steps },
    spec: null, plan: null, fastPath: null, ...extra,
  },
});

function project(s) {
  const dir = mkdtempSync(join(tmpdir(), 'sdlc-agy-'));
  mkdirSync(join(dir, 'docs', 'sdlc'), { recursive: true });
  writeFileSync(join(dir, 'docs', 'sdlc', 'state.json'), JSON.stringify(s));
  return dir;
}

function run(script, input) {
  const r = spawnSync(process.execPath, [script], { input: JSON.stringify(input), encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout.trim());
}

const agy = (event, cwd, extra = {}) => ({
  conversationId: extra.conversationId || randomUUID(),
  cwd, workspacePaths: [cwd], hookEventName: event, modelName: 'gemini', ...extra,
});
const write = (cwd, file, conversationId, name = 'write_file', key = 'TargetFile') =>
  agy('PreToolUse', cwd, { conversationId, stepIdx: 3, toolCall: { id: 'c1', name, args: { [key]: join(cwd, file) } } });

test('agy session-start: state -> injectSteps systemMessage with the summary', () => {
  const dir = project(state());
  const out = run(SESSION, agy('SessionStart', dir));
  const msg = out.injectSteps[0].systemMessage.systemMessage;
  assert.match(msg, /v0\.3-cart/);
  assert.equal(out.hookSpecificOutput, undefined);
  rmSync(dir, { recursive: true, force: true });
});

test('agy session-start: spec not approved -> summary warns not to edit source yet', () => {
  const dir = project(state());
  const msg = run(SESSION, agy('SessionStart', dir)).injectSteps[0].systemMessage.systemMessage;
  assert.match(msg, /src\/\*\*/);
  assert.match(msg, /fastPath/);
  rmSync(dir, { recursive: true, force: true });
});

test('agy session-start: spec approved, design pending -> summary reminds step 3 before the plan', () => {
  const dir = project(state({ requirements: 'approved', design: 'todo' }));
  const msg = run(SESSION, agy('SessionStart', dir)).injectSteps[0].systemMessage.systemMessage;
  assert.match(msg, /bước 3/);
  assert.doesNotMatch(msg, /fastPath/);
  rmSync(dir, { recursive: true, force: true });
});

test('agy session-start: no state -> empty object', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sdlc-agy-'));
  assert.deepEqual(run(SESSION, agy('SessionStart', dir)), {});
  rmSync(dir, { recursive: true, force: true });
});

test('agy pre-edit: source edit before spec approval -> allow with a reason, once per conversation', () => {
  const dir = project(state());
  const conv = randomUUID();
  const first = run(PRE, write(dir, 'src/cart.js', conv));
  assert.equal(first.decision, 'allow');
  assert.match(first.reason, /Cảnh báo/);
  const second = run(PRE, write(dir, 'src/cart.js', conv, 'replace_file_content', 'Path'));
  assert.deepEqual(second, { decision: 'allow' });
  rmSync(dir, { recursive: true, force: true });
});

test('agy pre-edit: non-source file -> plain allow', () => {
  const dir = project(state());
  assert.deepEqual(run(PRE, write(dir, 'README.md', randomUUID())), { decision: 'allow' });
  rmSync(dir, { recursive: true, force: true });
});

test('agy pre-edit: writing a plan while design is pending -> reminds step 3', () => {
  const dir = project(state({ requirements: 'approved', design: 'todo' }));
  const out = run(PRE, write(dir, 'docs/superpowers/plans/2026-11-30-cart.md', randomUUID()));
  assert.equal(out.decision, 'allow');
  assert.match(out.reason, /bước 3/);
  rmSync(dir, { recursive: true, force: true });
});

test('agy pre-edit: plan with design done -> plain allow', () => {
  const dir = project(state({ requirements: 'approved', design: 'done' }));
  assert.deepEqual(run(PRE, write(dir, 'docs/superpowers/plans/2026-11-30-cart.md', randomUUID())), { decision: 'allow' });
  rmSync(dir, { recursive: true, force: true });
});

test('agy post-spec: always an empty object (PostToolUse cannot inject in Antigravity)', () => {
  const dir = project(state({ requirements: 'approved' }));
  mkdirSync(join(dir, 'docs', 'specs'), { recursive: true });
  writeFileSync(join(dir, 'docs', 'specs', 'cart.md'), '- Trạng thái: Đã duyệt\n');
  const input = agy('PostToolUse', dir, { toolCall: { id: 'c2', name: 'write_file', args: { TargetFile: join(dir, 'docs', 'specs', 'cart.md') } } });
  assert.deepEqual(run(POST, input), {});
  rmSync(dir, { recursive: true, force: true });
});
