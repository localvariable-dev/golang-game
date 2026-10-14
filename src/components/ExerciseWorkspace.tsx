import { go } from '@codemirror/lang-go';
import { oneDark } from '@codemirror/theme-one-dark';
import CodeMirror from '@uiw/react-codemirror';
import React, { useCallback, useEffect, useState } from 'react';
import { ALL_EXERCISES, CHAPTERS } from '../data/curriculum';
import { formatGoCode, runGoCode } from '../utils/goRunner';
impor