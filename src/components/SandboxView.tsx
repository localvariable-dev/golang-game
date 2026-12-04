import { go } from '@codemirror/lang-go';
import { oneDark } from '@codemirror/theme-one-dark';
import CodeMirror from '@uiw/react-codemirror';
import React, { useCallback, useEffect, useState } from 'react';
import { SANDBOX_TEMPLATES } from '../data/curriculum';
import { formatGoCode, runGoCode } from '../utils/goRunner';
import type { RunResult } from '../types';

export const SandboxView: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(SANDBOX_TEMPLATES[0].id);
  const [code, setCode] = useState(SANDBOX_TEMPLATES[0].code);
  const [running, setRunning] = useState(false);
  const [runResult, setRunResult] = useState<RunResult | null>(null);

  const handleRun = useCallback(async () => {
    if (running) return;
    setRunning(true);
    try {
      const data = await runGoCode(code);
      setRunResult(data);
    } catch {
      setRunResult({
        ok: false,
        stdout: '',
        stderr: 'Could not reach the local Go runner server on /api/run.',
        exitCode: 1,
        durationMs: 0,
      });
    } finally {
      setRunning(false);
    }
  }, [code, running]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        void handleRun();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleRun]);

  const handleTemplateChange = (id: string) => {
    const found = SANDBOX_TEMPLATES.find((t) => t.id === id);
    if (!found) return;
    setSelectedTemplate(id);
    setCode(found.code);
    setRunResult(null);
  };

  const handleFormat = async () => {
    const formatted = await formatGoCode(code);
    if (formatted !== null) {
      setCode(formatted);
    }
  };

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-pixel text-xl text-white">Go Sandbox</h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Experiment freely with goroutines, channels, structs, and the Go standard library.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="sandbox-template" className="text-xs font-semibold text-[#94A3B8]">
            Template:
          </label>
          <select
            id="sandbox-template"
            value={selectedTemplate}
            onChange={(e) => handleTemplateChange(e.target.value)}
            className="min-h-[40px] rounded-lg border-2 border-[#232F4B] bg-[#141C2E] px-3 py-1.5 text-xs font-semibold text-white"
          >
            {SANDBOX_TEMPLATES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => void handleFormat()}
            className="min-h-[40px] rounded-lg border-2 border-[#232F4B] bg-[#141C2E] px-3 py-2 text-xs font-semibold text-[#CBD5E1] hover:border-[#00ADD8] hover:text-white"
          >
            gofmt
          </button>
          <button
            type="button"
            disabled={running}
            onClick={() => void handleRun()}
            className="rpg-btn min-h-[40px] rounded-lg bg-[#00ADD8] px-4 py-2 text-xs font-bold text-[#071018] hover:bg-[#22C1EA] disabled:opacity-60"
          >
            {running ? 'Running...' : 'Run Code'}
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rpg-card flex h-[300px] flex-col overflow-hidden rounded-xl sm:h-[380px] lg:h-[480px]">
          <div className="flex items-center justify-between border-b border-[#232F4B] bg-[#0B101B] px-4 py-2.5">
            <span className="font-mono-code text-xs font-semibold text-[#00ADD8]">
              main.go
            </span>
            <span className="hidden text-xs text-[#64748B] sm:inline">Cmd/Ctrl + Enter</span>
          </div>
          <div className="flex-1 overflow-auto bg-[#282c34]">
            <CodeMirror
              value={code}
              height="100%"
              theme={oneDark}
              extensions={[go()]}
              onChange={(val) => setCode(val)}
              className="h-full text-sm"
            />
          </div>
        </div>

        <div className="rpg-card flex h-[220px] flex-col overflow-hidden rounded-xl sm:h-[300px] lg:h-[480px]">
          <div className="flex items-center justify-between border-b border-[#232F4B] bg-[#0B101B] px-4 py-2.5">
            <span className="font-pixel text-xs text-[#94A3B8]">Output</span>
            {runResult && (
              <span className="font-mono-code text-xs text-[#94A3B8]">
                {runResult.ok ? 'Exit 0' : `Exit ${runResult.exitCode}`} ·{' '}
                {runResult.durationMs}ms
              </span>
            )}
          </div>
          <div className="font-mono-code flex-1 overflow-y-auto bg-[#070A12] p-4 text-xs leading-relaxed">
            {running ? (
              <p className="text-[#FBBF24]">Compiling and running main.go...</p>
            ) : !runResult ? (
              <p className="text-[#64748B]">
                Run your Go snippet to see stdout and compiler diagnostics here.
              </p>
            ) : (
              <div className="space-y-2">
                {runResult.stdout && (
                  <pre className="whitespace-pre-wrap text-[#F1F5F9]">
                    {runResult.stdout}
                  </pre>
                )}
                {runResult.stderr && (
                  <pre className="whitespace-pre-wrap text-[#FB7185]">
                    {runResult.stderr}
                  </pre>
                )}
                {runResult.ok && !runResult.stdout && !runResult.stderr && (
                  <p className="text-[#94A3B8]">(Program exited with no output)</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
