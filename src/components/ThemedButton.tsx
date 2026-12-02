import type { MouseEventHandler } from 'react';
import { withTheme } from '../hoc/withTheme';
import { themeStyles } from '../theme';
import type { ThemeType } from '../types';

interface ThemedButtonProps {
  label: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  variant: 'primary' | 'card';
  theme: ThemeType;
}

function ThemedButtonBase({ label, onClick, variant, theme }: ThemedButtonProps) {
  const palette = themeStyles[theme];
  const styles =
    variant === 'primary'
      ? {
          background: palette.buttonBackground,
          color: palette.buttonText,
          border: `2px solid ${palette.buttonBorder}`,
        }
      : {
          background: palette.cardBackground,
          color: palette.cardText,
          border: 'none',
        };

  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        ...styles,
        padding: '12px 24px',
        borderRadius: 8,
        fontSize: 16,
        cursor: 'pointer',
      }}
    >
      {label}
    </button>
  );
}

export const ThemedButton = withTheme(ThemedButtonBase);
