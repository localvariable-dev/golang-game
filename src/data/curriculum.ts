import type { Badge, Chapter, PlayerProgress, RankTier } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 'hello-gopheria',
    number: 1,
    title: 'Hello, Gopheria',
    regionName: 'The Emerald Meadow',
    subtitle: 'Master packages, printing, variables, and Go’s clean type system.',
    accentColor: '#34D399',
    exercises: [
      {
        id: 'go-1-1',
        chapterId: 'hello-gopheria',
        number: '1.1',
        title: 'First Spell',
        xp: 25,
        lore: 'You awaken in the Emerald Meadow of Gopheria. Every Go program begins with a package declaration and a main function—your first incantation.',
