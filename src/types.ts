export type ThemeType = 'light' | 'dark';

/** Проп, который HOC withTheme передаёт вниз оборачиваемому компоненту. */
export interface WithThemeProps {
  theme: ThemeType;
}

/** Палитра конкретной темы. */
export interface ThemeColors {
  background: string;
  textColor: string;
  buttonBackground: string;
  buttonText: string;
  cardBackground: string;
  cardText: string;
  buttonBorder: string;
}
