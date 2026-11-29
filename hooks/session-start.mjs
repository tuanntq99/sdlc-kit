#!/usr/bin/env node
// SessionStart: inject a short summary of the SDLC state, if the project has one.
// Claude Code gets additionalContext; Antigravity gets injectSteps.
import {
  readStdin, readState, summarize, emit, normalizeInput, emitAgy, agyInject, agyGuards,
} from './lib/state.mjs';

let agy = false;
try {
  const n = normalizeInput(readStdin());
  agy = !!n && n.platform === 'antigravity';
  const state = n && readState(n.cwd);
  if (agy) emitAgy(agyInject(state ? [summarize(state), ...agyGuards(state)].join('\n') : ''));
  else if (state) emit('SessionStart', summarize(state));
} catch {
  // never break the session
  if (agy) process.stdout.write('{}');
}
process.exit(0);
