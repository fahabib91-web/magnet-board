
import { Category, Stage } from './types';

export const CATEGORIES: Category[] = [
  { id: 'bio', name: 'Biological Sciences', color: '#ef4444' }, // red-500
  { id: 'med', name: 'Medical & Health', color: '#3b82f6' }, // blue-500
  { id: 'it', name: 'Information Technology', color: '#14b8a6' }, // teal-500
  { id: 'eng', name: 'Engineering & Technology', color: '#eab308' }, // yellow-500
  { id: 'bus', name: 'Business & Management', color: '#f97316' }, // orange-500
  { id: 'design', name: 'Creative & Design', color: '#22c55e' }, // green-500
  { id: 'social', name: 'Social Sciences', color: '#a855f7' }, // purple-500
  { id: 'env', name: 'Environmental Sciences', color: '#ec4899' }, // pink-500
];

// STAGES now represent the Tracks (areas between rings)
// The radii have been reduced to make the board smaller
export const STAGES = [
  { id: 1, name: 'Login / Ideation / Pre-Incubation', outer: 250, inner: 200, snap: 225 },
  { id: 2, name: 'TRL-3–6', outer: 200, inner: 150, snap: 175 },
  { id: 3, name: 'TRL-6', outer: 150, inner: 100, snap: 125 },
  { id: 4, name: 'Investment', outer: 100, inner: 50, snap: 75 },
  { id: 5, name: 'Exit', outer: 50, inner: 0, snap: 25 },
];

export const BOARD_SIZE = 600;
export const BOARD_CENTER = BOARD_SIZE / 2;
