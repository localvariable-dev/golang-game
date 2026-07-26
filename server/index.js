import cors from 'cors';
import express from 'express';
import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const app = express();
const PORT = process.env.PORT || 3001;
const GO_BIN = process.env.G