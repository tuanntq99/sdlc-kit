#!/usr/bin/env node
// PostToolUse (Write|Edit|MultiEdit): when a spec file has just been written
// with "Trạng thái: Đã duyệt" and SDLC step 3 (design) is not finished, nudge
// Claude to do the whiteboard / UI design step before superpowers:writing-plans.
// Warn only, once per session and feature.
// Antigravity: PostToolUse cannot inject context there, so this prints {} and
// pre-edit-warn.mjs gives the reminder when a plan file is about to be written.
import { mkdirSync, existsSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  readStdin, readState, toProjectRelative, isSpecPath, isApprovedSpecText, needsDesignStep, emit,
  isAntigravity,
} from './lib/state.mjs';

const safe = (s) => String(s).replace(/[^A-Za-z0-9._-]/g, '_');

try {
  const input = readStdin();
  if (isAntigravity(input)) {
    process.stdout.write('{}');
    process.exit(0);
  }
  const cwd = input && (input.cwd || process.cwd());
  const state = input && readState(cwd);
  const ti = (input && input.tool_input) || {};
  const rel = toProjectRelative(cwd, ti.file_path);

  if (state && rel && isSpecPath(rel, state) && needsDesignStep(state)) {
    const text = readFileSync(path.join(cwd, rel), 'utf8');
    if (isApprovedSpecText(text)) {
      const f = state.feature || {};
      const marker = path.join(tmpdir(), 'sdlc-kit',
        `design-${safe(input.session_id || 'nosession')}-${safe(f.id || 'nofeature')}`);
      if (!existsSync(marker)) {
        mkdirSync(path.dirname(marker), { recursive: true });
        writeFileSync(marker, new Date().toISOString());
        const design = (f.steps && f.steps.design) || 'todo';
        emit('PostToolUse', [
          `[sdlc-kit] Spec ${rel} đã được duyệt, nhưng bước 3 (Thiết kế) của tính năng "${f.id || '?'}" vẫn là ${design}.`,
          'Theo CLAUDE.md của dự án (quy trình sdlc-kit), làm bước 3 TRƯỚC khi gọi superpowers:writing-plans:',
          '- kiến trúc / luồng / dữ liệu thay đổi → skill sdlc-kit:sdlc-whiteboard',
          '- có màn hình hoặc giao diện → skill sdlc-kit:sdlc-ui-design',
          '- không có cả hai → đặt feature.steps.design = "n/a" trong docs/sdlc/state.json kèm lý do.',
          'Cập nhật feature.spec và feature.steps.requirements = "approved" nếu chưa. Nói ngắn với người dùng bước tiếp theo rồi làm.',
        ].join('\n'));
      }
    }
  }
} catch {
  // never break the session
}
process.exit(0);
