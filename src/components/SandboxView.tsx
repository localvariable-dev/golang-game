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
  const [running, setRunning] = useState(false)