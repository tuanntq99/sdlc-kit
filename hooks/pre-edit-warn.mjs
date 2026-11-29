#!/usr/bin/env node
// PreToolUse (Write|Edit|MultiEdit|NotebookEdit): warn once per session and
// feature when source code is edited before the feature's spec is approved.
// Warn only: this hook never returns a permission decision.
import { mkdirSync, existsSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  readStdin, readState, toProjectRelative, isSourcePath, needsSpecWarning, emit,
} from './lib/state.mjs';

function markerPath(sessionId, featureId) {
  const safe = (s) => String(s).replace(/[^A-Za-z0-9._-]/g, '_');
  return path.join(tmpdir(), 'sdlc-kit', `${safe(sessionId)}-${safe(featureId)}`);
}

try {
  const input = readStdin();
  const cwd = input && (input.cwd || process.cwd());
  const state = input && readState(cwd);
  const ti = (input && input.tool_input) || {};
  const rel = toProjectRelative(cwd, ti.file_path || ti.notebook_path);

  if (state && rel && isSourcePath(rel, state.sourceGlobs) && needsSpecWarning(state)) {
    const f = state.feature;
    const marker = markerPath(input.session_id || 'nosession', f.id || 'nofeature');
    if (!existsSync(marker)) {
      mkdirSync(path.dirname(marker), { recursive: true });
      writeFileSync(marker, new Date().toISOString());
      emit('PreToolUse', [
        `[sdlc-kit] Cảnh báo: đang sửa mã nguồn (${rel}) cho tính năng "${f.id}" khi spec chưa được duyệt `
          + `(requirements = ${(f.steps && f.steps.requirements) || 'todo'}).`,
        'Lệnh này vẫn được chạy. Hãy nói rõ với người dùng và hỏi họ muốn:',
        '(a) quay lại brainstorm/spec trước, hoặc',
        '(b) đi đường tắt: ghi lý do vào feature.fastPath trong docs/sdlc/state.json.',
        'Cảnh báo này chỉ hiện một lần cho tính năng này trong session.',
      ].join('\n'));
    }
  }
} catch {
  // never break the session
}
process.exit(0);
