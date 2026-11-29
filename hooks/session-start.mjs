#!/usr/bin/env node
// SessionStart: inject a short summary of the SDLC state, if the project has one.
import { readStdin, readState, summarize, emit } from './lib/state.mjs';

try {
  const input = readStdin();
  const state = input && readState(input.cwd || process.cwd());
  if (state) emit('SessionStart', summarize(state));
} catch {
  // never break the session
}
process.exit(0);
