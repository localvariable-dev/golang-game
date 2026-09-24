import React from 'react';
import { getLevelInfo } from '../data/curriculum';
import type { PlayerProgress } from '../types';
import { PixelGopher } from './PixelIcons';

export type AppView = 'map' | 'learn' | 'sandbox' | 'profile';
