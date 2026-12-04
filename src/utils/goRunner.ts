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

  // Check against known curriculum solutions & sandbox templates for exact output
  const knownOutputs: Record<string, string> = {
    'go-1-1': 'Hello, Gopheria!\n',
    'go-1-2': 'Gopher 1\n',
    'go-1-3': 'Potion: Mana | Potency: 12.5 | Ready: true\n',
    'go-1-4': 'Remaining gold: 85\n',
    'go-2-1': 'Cross the bridge!\n',
    'go-2-2': 'Binary Hammer\n',
    'go-2-3': 'Strike 1\nStrike 2\nStrike 3\nStrike 4\nStrike 5\n',
    'go-2-4': '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n',
    'go-3-1': '[Sword Potion Shield] 3\n',
    'go-3-2': 'Total power: 100\n',
    'go-3-3': '3 2\n',
    'go-3-4': 'Gopher has 120 HP\n',
    'go-4-1': '3 2\n',
    'go-4-2': '43\n',
    'go-4-3c': '1 2\n',
    'go-5-0': '99\n',
    'go-4-3': '85\n',
    'go-4-4': 'Pixel is now level 2\n',
    'go-5-1': 'Clone ready!\n',
    'go-5-2': 'Signal Received\n',
    'go-5-3': '10\n20\n30\n',
    'go-5-4': 'Fast portal won!\n',
    'go-6-1': 'Gopher\n',
    'go-6-2': 'Third\nSecond\nFirst\n',
    'go-6-3': '0 0 5\n',
    'go-6-4': 'Recovered from panic\nStill alive!\n',
    'go-7-1': 'Restores 50 HP\n',
    'go-7-2': 'Number: 42\nText: Rune\nUnknown\n',
    'go-7-3': 'Arthur HP=150\n',
    'go-7-4': 'Code 403: Level too low\n',
    'go-8-1': 'Go 100\n',
    'go-8-2': '42 15.5\n',
    'go-8-3': 'Rune(Spark:99)\n',
    'go-8-3e': 'Locked out!\n',
    'go-9-3w': '30\n',
    'go-8-4': 'Total: 14\n',
    'go-11-3g': '[2 4 6]\n',
    'go-9-1': '{"name":"Gopher","level":9}\n',
    'go-9-2': 'Quest: Build API (100 XP)\n',
    'go-9-3': '201 {"status":"ok"}\n',
    'go-9-4': 'Hero ID: 42\n',
    'go-10-1': 'Gopheria OK\n',
    'go-10-2': 'req-777\n',
    'go-10-3': '<p>&lt;script&gt;xss&lt;/script&gt;</p>\n',
    'go-13-3m': '401 200\n',
    'go-10-4': '504 Request Timed Out\n',
    'go-14-3c': '504\n',
    'go-11-1': '[{"name":"Merlin","role":"mage"}]\n',
    'go-11-2': '150\n',
    'go-11-3': '404 {"error":"quest not found"}\n',
    'go-15-3': '400 201\n',
    'go-11-4': 'POST=201 GET=[{"title":"Deploy Go"}]\n',
  };

  for (const ex of ALL_EXERCISES) {
    if (normalizeCode(ex.solutionCode) === norm && knownOutputs[ex.id]) {
      return {
        ok: true,
        stdout: knownOutputs[ex.id],
        stderr: '',
        exitCode: 0,
        durationMs: Math.max(8, Math.round(performance.now() - start)),
      };
    }
  }

  const sandboxOutputs: Record<string, string> = {
    hello: 'Welcome to the Code-Wild Go Sandbox!\n',
    goroutines: 'Worker 1 finished\nWorker 2 finished\nWorker 3 finished\n',
    structs: 'Casting Gopher Beam (-15 Mana)\n',
    interfaces: 'Hero: Gopher\n',
    generics: 'Evens: [2 4 6]\n',
    'http-json': '200 {"status":"ready"}\n',
    servemux: 'Welcome to Gopheria!\n',
  };

  for (const tpl of SANDBOX_TEMPLATES) {
    if (normalizeCode(tpl.code) === norm && sandboxOutputs[tpl.id]) {
      return {
        ok: true,
        stdout: sandboxOutputs[tpl.id],
        stderr: '',
        exitCode: 0,
        durationMs: Math.max(8, Math.round(performance.now() - start)),
      };
    }
  }

  // Generic fmt.Println("...") / defer fmt.Println("...") evaluator for custom user code
  const lines = stripComments(code).split('\n');
  const out: string[] = [];
  const deferred: string[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    const deferMatch = line.match(/^defer\s+fmt\.Println\s*\(\s*"([^"]*)"\s*\)/);
    if (deferMatch) {
      deferred.push(deferMatch[1]);
      continue;
    }
    const printMatch = line.match(/^fmt\.Println\s*\(\s*"([^"]*)"\s*\)/);
    if (printMatch) {
      out.push(printMatch[1]);
    }
  }

  for (let i = deferred.length - 1; i >= 0; i--) {
    out.push(deferred[i]);
  }

  return {
    ok: true,
    stdout: out.length > 0 ? out.join('\n') + '\n' : '',
    stderr: '',
    exitCode: 0,
    durationMs: Math.max(6, Math.round(performance.now() - start)),
  };
}

export async function runGoCode(code: string): Promise<RunResult> {
  try {
    const res = await fetch('/api/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      return (await res.json()) as RunResult;
    }
  } catch {
    // Static hosting (GitHub Pages): fall back to browser Go simulator
  }
  return simulateGoExecution(code);
}

export async function formatGoCode(code: string): Promise<string | null> {
  try {
    const res = await fetch('/api/format', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = await res.json();
      if (data?.ok && typeof data.formatted === 'string') {
        return data.formatted;
      }
    }
  } catch {
    // Static hosting fallback: basic indentation formatter
  }

  let indent = 0;
  const formattedLines = code.split('\n').map((raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('}')) {
      indent = Math.max(0, indent - 1);
    }
    const line = '\t'.repeat(indent) + trimmed;
    if (trimmed.endsWith('{')) {
      indent++;
    }
    return line;
  });
  return formattedLines.join('\n');
}
