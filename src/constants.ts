import { PainterStyle } from "./types";

export const PAINTER_STYLES: PainterStyle[] = [
  {
    id: 'van-gogh',
    name: 'Van Gogh',
    primary: '#1e3a8a', // Deep blue
    secondary: '#fbbf24', // Yellow
    accent: '#065f46', // Cypress green
    background: '#fef3c7',
    fontSans: 'Inter',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#1e3a8a',
      '--secondary': '#fbbf24',
      '--accent': '#065f46',
      '--bg-gradient': 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
    }
  },
  {
    id: 'monet',
    name: 'Monet',
    primary: '#93c5fd', // Soft blue
    secondary: '#f9a8d4', // Soft pink
    accent: '#86efac', // Soft green
    background: '#f0f9ff',
    fontSans: 'Inter',
    fontSerif: 'Libre Baskerville',
    cssVars: {
      '--primary': '#93c5fd',
      '--secondary': '#f9a8d4',
      '--accent': '#86efac',
      '--bg-gradient': 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
    }
  },
  {
    id: 'picasso',
    name: 'Picasso',
    primary: '#b91c1c', // Bold red
    secondary: '#1d4ed8', // Bold blue
    accent: '#f59e0b', // Bold yellow
    background: '#f3f4f6',
    fontSans: 'Space Grotesk',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#b91c1c',
      '--secondary': '#1d4ed8',
      '--accent': '#f59e0b',
      '--bg-gradient': 'linear-gradient(45deg, #b91c1c 0%, #1d4ed8 100%)',
    }
  },
  {
    id: 'dali',
    name: 'Dalí',
    primary: '#78350f', // Desert brown
    secondary: '#0ea5e9', // Sky blue
    accent: '#fcd34d', // Gold
    background: '#fffbeb',
    fontSans: 'Inter',
    fontSerif: 'Playfair Display',
    cssVars: {
      '--primary': '#78350f',
      '--secondary': '#0ea5e9',
      '--accent': '#fcd34d',
      '--bg-gradient': 'linear-gradient(180deg, #fffbeb 0%, #fef3c7 100%)',
    }
  },
  {
    id: 'kandinsky',
    name: 'Kandinsky',
    primary: '#000000',
    secondary: '#ef4444',
    accent: '#3b82f6',
    background: '#ffffff',
    fontSans: 'Outfit',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#000000',
      '--secondary': '#ef4444',
      '--accent': '#3b82f6',
      '--bg-gradient': 'radial-gradient(circle, #ef4444 0%, #3b82f6 100%)',
    }
  },
  {
    id: 'mondrian',
    name: 'Mondrian',
    primary: '#ff0000',
    secondary: '#0000ff',
    accent: '#ffff00',
    background: '#ffffff',
    fontSans: 'Inter',
    fontSerif: 'Helvetica',
    cssVars: {
      '--primary': '#ff0000',
      '--secondary': '#0000ff',
      '--accent': '#ffff00',
      '--bg-gradient': 'linear-gradient(to right, #ff0000 33%, #0000ff 33% 66%, #ffff00 66%)',
    }
  },
  {
    id: 'warhol',
    name: 'Warhol',
    primary: '#ec4899', // Pink
    secondary: '#06b6d4', // Cyan
    accent: '#a855f7', // Purple
    background: '#fdf2f8',
    fontSans: 'Inter',
    fontSerif: 'Impact',
    cssVars: {
      '--primary': '#ec4899',
      '--secondary': '#06b6d4',
      '--accent': '#a855f7',
      '--bg-gradient': 'linear-gradient(135deg, #ec4899 0%, #06b6d4 100%)',
    }
  },
  {
    id: 'basquiat',
    name: 'Basquiat',
    primary: '#000000',
    secondary: '#facc15', // Crown yellow
    accent: '#dc2626', // Red
    background: '#e5e7eb',
    fontSans: 'JetBrains Mono',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#000000',
      '--secondary': '#facc15',
      '--accent': '#dc2626',
      '--bg-gradient': 'linear-gradient(135deg, #000000 0%, #374151 100%)',
    }
  },
  {
    id: 'hokusai',
    name: 'Hokusai',
    primary: '#1e40af', // Prussian blue
    secondary: '#ffffff',
    accent: '#9ca3af',
    background: '#f3f4f6',
    fontSans: 'Inter',
    fontSerif: 'Noto Serif JP',
    cssVars: {
      '--primary': '#1e40af',
      '--secondary': '#ffffff',
      '--accent': '#9ca3af',
      '--bg-gradient': 'linear-gradient(to bottom, #1e40af 0%, #ffffff 100%)',
    }
  },
  {
    id: 'klimt',
    name: 'Klimt',
    primary: '#854d0e', // Gold/Bronze
    secondary: '#000000',
    accent: '#ca8a04',
    background: '#fefce8',
    fontSans: 'Inter',
    fontSerif: 'Cormorant Garamond',
    cssVars: {
      '--primary': '#854d0e',
      '--secondary': '#000000',
      '--accent': '#ca8a04',
      '--bg-gradient': 'linear-gradient(135deg, #ca8a04 0%, #854d0e 100%)',
    }
  },
  {
    id: 'kahlo',
    name: 'Kahlo',
    primary: '#047857', // Jungle green
    secondary: '#be123c', // Flower red
    accent: '#f59e0b', // Sun yellow
    background: '#ecfdf5',
    fontSans: 'Inter',
    fontSerif: 'Libre Baskerville',
    cssVars: {
      '--primary': '#047857',
      '--secondary': '#be123c',
      '--accent': '#f59e0b',
      '--bg-gradient': 'linear-gradient(135deg, #047857 0%, #be123c 100%)',
    }
  },
  {
    id: 'matisse',
    name: 'Matisse',
    primary: '#2563eb', // Blue cutouts
    secondary: '#ea580c', // Orange
    accent: '#16a34a', // Green
    background: '#ffffff',
    fontSans: 'Outfit',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#2563eb',
      '--secondary': '#ea580c',
      '--accent': '#16a34a',
      '--bg-gradient': 'linear-gradient(135deg, #2563eb 0%, #ea580c 100%)',
    }
  },
  {
    id: 'rembrandt',
    name: 'Rembrandt',
    primary: '#451a03', // Dark brown
    secondary: '#92400e', // Amber
    accent: '#fef3c7', // Light highlight
    background: '#1c1917',
    fontSans: 'Inter',
    fontSerif: 'Playfair Display',
    cssVars: {
      '--primary': '#451a03',
      '--secondary': '#92400e',
      '--accent': '#fef3c7',
      '--bg-gradient': 'radial-gradient(circle at 30% 30%, #92400e 0%, #1c1917 100%)',
    }
  },
  {
    id: 'vermeer',
    name: 'Vermeer',
    primary: '#1d4ed8', // Ultramarine
    secondary: '#eab308', // Yellow
    accent: '#ffffff',
    background: '#f8fafc',
    fontSans: 'Inter',
    fontSerif: 'Cormorant Garamond',
    cssVars: {
      '--primary': '#1d4ed8',
      '--secondary': '#eab308',
      '--accent': '#ffffff',
      '--bg-gradient': 'linear-gradient(135deg, #1d4ed8 0%, #eab308 100%)',
    }
  },
  {
    id: 'okeeffe',
    name: "O'Keeffe",
    primary: '#f43f5e', // Petal pink/red
    secondary: '#6366f1', // Sky blue
    accent: '#ffffff',
    background: '#fff1f2',
    fontSans: 'Inter',
    fontSerif: 'Playfair Display',
    cssVars: {
      '--primary': '#f43f5e',
      '--secondary': '#6366f1',
      '--accent': '#ffffff',
      '--bg-gradient': 'linear-gradient(135deg, #f43f5e 0%, #6366f1 100%)',
    }
  },
  {
    id: 'banksy',
    name: 'Banksy',
    primary: '#000000',
    secondary: '#ef4444', // Red balloon
    accent: '#ffffff',
    background: '#d1d5db',
    fontSans: 'Inter',
    fontSerif: 'Impact',
    cssVars: {
      '--primary': '#000000',
      '--secondary': '#ef4444',
      '--accent': '#ffffff',
      '--bg-gradient': 'linear-gradient(to bottom, #d1d5db 0%, #9ca3af 100%)',
    }
  },
  {
    id: 'kusama',
    name: 'Kusama',
    primary: '#facc15', // Yellow
    secondary: '#000000', // Black dots
    accent: '#000000',
    background: '#facc15',
    fontSans: 'Outfit',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#facc15',
      '--secondary': '#000000',
      '--accent': '#000000',
      '--bg-gradient': 'radial-gradient(circle, #000000 10%, transparent 11%)',
    }
  },
  {
    id: 'rothko',
    name: 'Rothko',
    primary: '#991b1b', // Red block
    secondary: '#1e3a8a', // Blue block
    accent: '#000000',
    background: '#450a0a',
    fontSans: 'Inter',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#991b1b',
      '--secondary': '#1e3a8a',
      '--accent': '#000000',
      '--bg-gradient': 'linear-gradient(to bottom, #991b1b 50%, #1e3a8a 50%)',
    }
  },
  {
    id: 'lichtenstein',
    name: 'Lichtenstein',
    primary: '#ef4444',
    secondary: '#3b82f6',
    accent: '#facc15',
    background: '#ffffff',
    fontSans: 'Impact',
    fontSerif: 'Georgia',
    cssVars: {
      '--primary': '#ef4444',
      '--secondary': '#3b82f6',
      '--accent': '#facc15',
      '--bg-gradient': 'radial-gradient(circle, #000000 1px, transparent 1px)',
    }
  },
  {
    id: 'da-vinci',
    name: 'Da Vinci',
    primary: '#44403c', // Sepia
    secondary: '#78716c',
    accent: '#d6d3d1',
    background: '#e7e5e4',
    fontSans: 'Inter',
    fontSerif: 'Cormorant Garamond',
    cssVars: {
      '--primary': '#44403c',
      '--secondary': '#78716c',
      '--accent': '#d6d3d1',
      '--bg-gradient': 'linear-gradient(135deg, #e7e5e4 0%, #d6d3d1 100%)',
    }
  }
];

export const MODELS = [
  { id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash' },
  { id: 'gemini-3.1-pro-preview', name: 'Gemini 3.1 Pro' },
  { id: 'gpt-4o-mini', name: 'GPT-4o Mini (Simulated)' },
  { id: 'claude-3.5-sonnet', name: 'Claude 3.5 Sonnet (Simulated)' },
  { id: 'grok-4-fast-reasoning', name: 'Grok 4 Fast (Simulated)' }
];
