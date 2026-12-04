import cors from 'cors';
import express from 'express';
import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const app = express();
const PORT = process.env.PORT || 3001;
const GO_BIN = process.env.GO_BIN || 'go';
const GOFMT_BIN = process.env.GOFMT_BIN || 'gofmt';

app.use(cors());
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  execFile(GO_BIN, ['version'], { timeout: 3000 }, (err, stdout) => {
    if (err) {
      return res.status(500).json({ ok: false, error: 'Go compiler not found' });
    }
    res.json({ ok: true, goVersion: stdout.trim() });
  });
});

app.post('/api/run', async (req, res) => {
  const { code } = req.body ?? {};
  if (typeof code !== 'string' || !code.trim()) {
    return res.status(400).json({
      ok: false,
      stdout: '',
      stderr: 'No Go code provided.',
      exitCode: 1,
      durationMs: 0,
    });
  }

  if (code.length > 32000) {
    return res.status(400).json({
      ok: false,
      stdout: '',
      stderr: 'Code exceeds maximum allowed length (32KB).',
      exitCode: 1,
      durationMs: 0,
    });
  }

  let tmpDir = '';
  const start = Date.now();

  try {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'code-wild-go-'));
    await fs.writeFile(
      path.join(tmpDir, 'go.mod'),
      'module codewild/quest\n\ngo 1.21\n',
      'utf8'
    );
    await fs.writeFile(path.join(tmpDir, 'main.go'), code, 'utf8');

    const result = await new Promise((resolve) => {
      execFile(
        GO_BIN,
        ['run', 'main.go'],
        {
          cwd: tmpDir,
          timeout: 5000,
          maxBuffer: 256 * 1024,
          env: {
            ...process.env,
            GOCACHE: path.join(os.tmpdir(), 'codedex-go-cache'),
          },
        },
        (error, stdout, stderr) => {
          const durationMs = Date.now() - start;
          if (error) {
            const timedOut = error.killed || error.signal === 'SIGTERM';
            const exitCode = typeof error.code === 'number' ? error.code : 1;
            const cleanStderr = timedOut
              ? 'Execution timed out after 5 seconds (check for infinite loops or blocking channels).'
              : (stderr || error.message || 'Compilation or runtime error.');
            resolve({
              ok: false,
              stdout: stdout || '',
              stderr: cleanStderr,
              exitCode,
              durationMs,
              timedOut,
            });
            return;
          }
          resolve({
            ok: true,
            stdout: stdout || '',
            stderr: stderr || '',
            exitCode: 0,
            durationMs,
          });
        }
      );
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({
      ok: false,
      stdout: '',
      stderr: err instanceof Error ? err.message : 'Internal runner error',
      exitCode: 1,
      durationMs: Date.now() - start,
    });
  } finally {
    if (tmpDir) {
      await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
    }
  }
});

app.post('/api/format', async (req, res) => {
  const { code } = req.body ?? {};
  if (typeof code !== 'string') {
    return res.status(400).json({ ok: false, error: 'No code provided.' });
  }

  let tmpDir = '';
  try {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'codedex-gofmt-'));
    const filePath = path.join(tmpDir, 'main.go');
    await fs.writeFile(filePath, code, 'utf8');

    const result = await new Promise((resolve) => {
      execFile(GOFMT_BIN, [filePath], { timeout: 3000, maxBuffer: 256 * 1024 }, (err, stdout, stderr) => {
        if (err) {
          resolve({ ok: false, error: stderr || err.message || 'gofmt syntax error' });
          return;
        }
        resolve({ ok: true, formatted: stdout });
      });
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Format failed',
    });
  } finally {
    if (tmpDir) {
      await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
    }
  }
});

app.listen(PORT, () => {
  console.log(`Code-Wild Go runner listening on http://localhost:${PORT}`);
});
