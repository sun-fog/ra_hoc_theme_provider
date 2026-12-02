import type { ThemeColors, ThemeType } from './types';

export const themeStyles: Record<ThemeType, ThemeColors> = {
  light: {
    background: '#ffffff',
    textColor: '#111111',
    buttonBackground: '#1f1f1f',
    buttonText: '#ffffff',
    cardBackground: '#efefef',
    cardText: '#111111',
    buttonBorder: '#1f1f1f'
  },
  dark: {
    background: '#3b3b3b',
    textColor: '#ffffff',
    buttonBackground: 'transparent',
    buttonText: '#ffffff',
    cardBackground: '#4a4a4a',
    cardText: '#ffffff',
    buttonBorder: '#ffffff'
  }
};
