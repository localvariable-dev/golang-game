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

