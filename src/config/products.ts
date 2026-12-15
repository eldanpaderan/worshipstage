import type { Product } from '../types/product';
import { EXTERNAL_LINKS } from './links';

export const PRODUCTS: Product[] = [
  {
    id: 'lyrics',
    name: 'Lyrics',
    summary: 'Present lyrics and run your worship setlist, with MIDI control and live sync for your team.',
    status: 'available',
    url: EXTERNAL_LINKS.lyrics,
    free: true,
  },
  {
    id: 'metronome',
    name: 'Metronome',
    summary: 'A stage-ready metronome with BPM control and song sequencing for live performance.',
    status: 'available',
    url: EXTERNAL_LINKS.metronome,
    free: true,
  },
  {
    id: 'studio',
    name: 'Studio',
    summary: 'A browser-based worship pad player for sustained pads under your worship set.',
    status: 'coming-soon',
    free: true,
  },
  {
    id: 'sounds',
    name: 'Sounds',
    summary: 'Original sound libraries and downloadable presets for worship keyboardists.',
    status: 'coming-soon',
    free: false,
  },
  {
    id: 'setlist',
    name: 'Setlist',
    summary: 'One shared setlist that connects Lyrics, Metronome and Studio.',
    status: 'coming-soon',
    free: true,
  },
];
