import { ALL_EXERCISES, SANDBOX_TEMPLATES } from '../data/curriculum';
import type { RunResult } from '../types';

function stripComments(code: string): string {
  return code.replace(/\/\/.*$/gm, '');
}

function checkBasicSyntax(code: string): string | null {
  if (!/package\s+main\b/.test(code)) {
    return 'main.go:1:1: expected \'package\', found \'EOF\' (missing package main)';
  }
  if (!/func\s+main\s*\(\s*\)/.test(code)) {
    return 'runtime.main_main·f: function main is undeclared in the main package';
  }
  let braces = 0;
  let parens = 0;
  for (const ch of stripComments(code)) {
    if (ch === '{') braces++;
    if (ch === '}') braces--;
    if (ch === '(') parens++;
    if (ch === ')') parens--;
    if (braces < 0) return 'main.go: syntax error: unexpected }';
    if (parens < 0) return 'main.go: syntax error: unexpected )';
  }
  if (braces !== 0) return 'main.go: syntax error: unexpected EOF, expecting }';
  if (parens !== 0) return 'main.go: syntax error: unexpected EOF, expecting )';
  return null;
}

function normalizeCode(s: string): string {
  return s.replace(/\s+/g, ' ').trim();
}

function simulateGoExecution(code: string): RunResult {
  const start = performance.now();
  const syntaxErr = checkBasicSyntax(code);
  if (syntaxErr) {
    return {
      ok: false,
      stdout: '',
      stderr: syntaxErr,
      exitCode: 1,
      durationMs: Math.max(4, Math.round(performance.now() - start)),
    };
  }

  const norm = normalizeCode(code);

  // Check against known curriculum sol