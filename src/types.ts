export type TimerMode = 'timer' | 'stopwatch';

export type DisplayLayout = 'split' | 'timer-hero' | 'text-hero';

export type SoundType = 'chime' | 'beep' | 'fanfare' | 'marimba' | 'silent';

export type TrafficSignal = 'red' | 'yellow' | 'green' | 'none';

export type FontSize = 'medium' | 'large' | 'huge' | 'gigantic';

export interface ColorTheme {
  id: string;
  name: string;
  bgClass: string;
  textClass: string;
  accentBg: string;
  accentText: string;
  borderClass: string;
  badgeBg: string;
  badgeText: string;
  cardBg: string;
  cardText: string;
  timerBg: string;
  timerText: string;
}

export interface PresetItem {
  id: string;
  title: string;
  subtitle?: string;
  durationMinutes: number;
  durationSeconds: number;
  themeId: string;
  iconName: string;
  signal?: TrafficSignal;
  soundType?: SoundType;
}

export interface LapTime {
  id: number;
  timeMs: number;
  formatted: string;
}
