// Shared helpers for sdlc-kit hooks. Every function is total: it returns a
// safe value instead of throwing, because a hook must never break a session.
import { readFileSync } from 'node:fs';
import path from 'node:path';

export const STATE_REL = 'docs/sdlc/state.json';
const SPEC_OK = new Set(['approved', 'done', 'n/a']);

export function readStdin() {
  try {
    const raw = readFileSync(0, 'utf8');
    return raw.trim() ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function readState(cwd) {
  try {
    if (!cwd) return null;
    const s = JSON.parse(readFileSync(path.join(cwd, STATE_REL), 'utf8'));
    return s && typeof s === 'object' && !Array.isArray(s) ? s : null;
  } catch {
    return null;
  }
}

// Normalise both sides to forward slashes so Windows paths compare cleanly.
export function toProjectRelative(cwd, filePath) {
  if (!cwd || !filePath || typeof filePath !== 'string') return null;
  const fwd = (p) => p.replace(/\\/g, '/');
  const base = fwd(path.resolve(cwd));
  const abs = fwd(path.resolve(cwd, filePath));
  const rel = path.posix.relative(base, abs);
  if (!rel || rel.startsWith('..') || path.posix.isAbsolute(rel)) return null;
  return rel;
}

export function isSourcePath(rel, globs) {
  if (!rel || !Array.isArray(globs)) return false;
  return globs.some((g) => {
    try {
      return typeof g === 'string' && path.posix.matchesGlob(rel, g);
    } catch {
      return false;
    }
  });
}

export function needsSpecWarning(state) {
  const f = state && state.feature;
  if (!f || typeof f !== 'object' || f.fastPath) return false;
  const req = f.steps && f.steps.requirements;
  return !SPEC_OK.has(req);
}

const STEP_ORDER = [
  ['requirements', '2. Yêu cầu'],
  ['design', '3. Thiết kế'],
  ['build', '4. Phát triển'],
  ['test', '5. Kiểm thử'],
  ['release', '6. Triển khai'],
];

export function currentStep(state) {
  const steps = (state && state.feature && state.feature.steps) || {};
  for (const [key, label] of STEP_ORDER) {
    if (!['done', 'n/a'].includes(steps[key])) return { key, label, status: steps[key] || 'todo' };
  }
  return null;
}

export function summarize(state) {
  const lines = ['[sdlc-kit] Dự án dùng quy trình 7 bước SDLC (docs/sdlc/state.json).'];
  if (state.localOnly === true) {
    lines.push('Chế độ local-only: tài liệu sdlc chỉ ở máy (docs/sdlc/, CLAUDE.local.md), không commit; không đẩy lên claude.ai nếu người dùng chưa cho phép.');
  }
  const f = state.feature;
  if (f && f.id) {
    const step = currentStep(state);
    lines.push(`Tính năng đang làm: ${f.id}${f.fastPath ? ` (đường tắt: ${f.fastPath})` : ''}`);
    lines.push(step ? `Bước hiện tại: ${step.label} (${step.status})` : 'Tính năng đã đi hết bước 6.');
    if (f.spec) lines.push(`Spec: ${f.spec}`);
    if (f.plan) lines.push(`Plan: ${f.plan}`);
  } else {
    lines.push('Chưa có tính năng nào đang làm.');
  }
  const p = state.project || {};
  lines.push(`Dự án: kế hoạch ${p.phase1 || 'todo'} · kiến trúc ${p.architecture || 'todo'} · vận hành ${p.operate || 'todo'}`);
  lines.push('Dùng /sdlc-next để xem việc tiếp theo, hoặc skill sdlc-kit:sdlc để điều phối.');
  return lines.slice(0, 10).join('\n');
}

// A spec counts as approved when it carries the line "Trạng thái: Đã duyệt"
// (bold markers and case are tolerated).
export function isApprovedSpecText(text) {
  return typeof text === 'string' && /Trạng thái:\s*\**\s*Đã duyệt/i.test(text);
}

// Spec files: the feature's declared spec, or any Markdown under a specs/ folder
// inside docs/ (covers docs/specs/ and docs/superpowers/specs/).
export function isSpecPath(rel, state) {
  if (!rel) return false;
  const declared = state && state.feature && state.feature.spec;
  if (declared && rel === String(declared).replace(/\\/g, '/').replace(/^\.\//, '')) return true;
  return path.posix.matchesGlob(rel, 'docs/**/specs/**/*.md') || path.posix.matchesGlob(rel, 'docs/specs/*.md');
}

// True when step 3 still has to happen before planning.
export function needsDesignStep(state) {
  const f = state && state.feature;
  if (f && f.fastPath) return false;
  const design = f && f.steps && f.steps.design;
  return !['done', 'n/a', 'approved'].includes(design);
}

export function emit(event, text) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: event, additionalContext: text } }));
}
