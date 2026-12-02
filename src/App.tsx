import { useState } from 'react';
import { ThemedButton } from './components/ThemedButton';
import { themeStyles } from './theme';
import type { ThemeType } from './types';

function App() {
  const [theme, setTheme] = useState<ThemeType>('light');

  const palette = themeStyles[theme];

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  };

  const appStyle: React.CSSProperties = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: palette.background,
    color: palette.textColor
  };

  return (
    <div style={appStyle}>
      <ThemedButton
        label={`Переключить тему (сейчас: ${theme})`}
        variant="primary"
        onClick={toggleTheme}
        theme={theme}
      />
      <ThemedButton
        label="Кнопка с темой"
        variant="card"
        theme={theme}
      />
    </div>
  );
}

export default App;
