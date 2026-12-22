import type { ImageMetadata } from 'astro';
import nextIcon from '../assets/apps/next.png';
import udcIcon from '../assets/apps/ultimate-desktop-cleaner.png';

export interface App {
  name: string;
  description: string;
  icon: ImageMetadata;
  /** For artwork that fills its square: rounds the corners, as a launcher would. */
  iconFullBleed?: boolean;
  status: string;
  tags: string[];
  /** Store listing or install page, once the app is published. */
  href?: string;
}

export const apps: App[] = [
  {
    name: 'Ultimate Desktop Cleaner',
    description:
      'Meet Ruggy, a cloth-physics rug you drag over desktop clutter, and Dustin, his robot vacuum sidekick, who eats the files you feed him. They land in the Recycle Bin, so you can always make him spit them out. Your Windows 11 desktop, finally clean.',
    icon: udcIcon,
    status: 'On the Microsoft Store',
    tags: ['Tauri', 'Rust', 'three.js', 'TypeScript'],
    href: 'https://apps.microsoft.com/detail/9NJKPJ530GS2',
  },
  {
    name: 'Next',
    description:
      'A content-driven Kodi skin that puts your library center stage. It’s a revamp of Estuary, Kodi’s default: ready out of the box and lit by your artwork, so whatever you focus lights the screen around it. Home, the library, the player and the TV guide are all redrawn to match, in dark, in light, or switching at your own sunrise and sunset.',
    icon: nextIcon,
    iconFullBleed: true,
    status: 'For Kodi 21 and 22',
    tags: ['Kodi XML', 'Python', 'Pillow'],
    href: 'https://kodi.madebysimon.dev',
  },
];
