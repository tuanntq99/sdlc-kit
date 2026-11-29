#!/usr/bin/env node
// PreToolUse (Write|Edit|MultiEdit|NotebookEdit): warn once per session and
// feature when source code is edited before the feature's spec is approved.
// Warn only: in Claude Code this hook never returns a permission decision; in
// Antigravity it always answers "allow" and carries the warning as `reason`.
// Antigravity cannot inject context after a tool runs, so there the "design
// before plan" reminder (post-spec-approved.mjs in Claude Code) is given here,
// when a plan file is about to be written.
import { mkdirSync, existsSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  readStdin, readState, toProjectRelative, isSourcePath, needsSpecWarning, emit,
  normalizeInput, emitAgy, isPlanPath, specApproved, needsDesignStep, designReminder,
} from './lib/state.mjs';

const safe = (s) => String(s).replace(/[^A-Za-z0-9._-]/g, '_');

// True the first time a (kind, session, feature) is seen.
function firstTime(kind, sessionId, featureId) {
  const marker = path.join(tmpdir(), 'sdlc-kit', `${kind}${safe(sessionId || 'nosession')}-${safe(featureId || 'nofeature')}`);
  if (existsSync(marker)) return false;
  mkdirSync(path.dirname(marker), { recursive: true });
  writeFileSync(marker, new Date().toISOString());
  return true;
}

function specWarning(rel, f) {
  return [
    `[sdlc-kit] Cảnh báo: đang sửa mã nguồn (${rel}) cho tính năng "${f.id}" khi spec chưa được duyệt `
      + `(requirements = ${(f.steps && f.steps.requirements) || 'todo'}).`,
    'Lệnh này vẫn được chạy. Hãy nói rõ với người dùng và hỏi họ muốn:',
    '(a) quay lại brainstorm/spec trước, hoặc',
    '(b) đi đường tắt: ghi lý do vào feature.fastPath trong docs/sdlc/state.json.',
    'Cảnh báo này chỉ hiện một lần cho tính năng này trong session.',
  ].join('\n');
}

let agy = false;
try {
  const n = normalizeInput(readStdin());
  agy = !!n && n.platform === 'antigravity';
  const state = n && readState(n.cwd);
  const rel = n && toProjectRelative(n.cwd, n.filePath);
  let text = '';

  if (state && rel) {
    const f = state.feature || {};
    if (isSourcePath(rel, state.sourceGlobs) && needsSpecWarning(state)) {
      if (firstTime('', n.sessionId, f.id)) text = specWarning(rel, f);
    } else if (agy && isPlanPath(rel, state) && specApproved(state) && needsDesignStep(state)) {
      if (firstTime('design-', n.sessionId, f.id)) text = designReminder(f, `Sắp viết plan ${rel}`);
    }
  }

  if (agy) emitAgy(text ? { decision: 'allow', reason: text } : { decision: 'allow' });
  else if (text) emit('PreToolUse', text);
} catch {
  // never break the session
  if (agy) process.stdout.write('{"decision":"allow"}');
}
process.exit(0);
