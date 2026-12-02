# Theme HOC Demo

Приложение на Vite + React + TypeScript, демонстрирующее компонент высшего порядка (HOC) `withTheme`, который передаёт оборачиваемым компонентам текущую тему оформления через пропсы. Управление темой живёт в родительском компоненте `App` — React Context не используется.

## Возможности

- Кнопка «Переключить тему» переключает оформление между `light` и `dark`.
- Любой компонент, обёрнутый в `withTheme`, получает проп `theme` и меняет стили при переключении.
- HOC сохраняет `displayName` исходного компонента (`withTheme(ThemedButton)`) и поддерживает `forwardRef`.
- Полная типизация: тип `any` не используется, все пропсы описаны интерфейсами и типами.

## Стек

- [Vite](https://vitejs.dev/) — сборщик и dev-сервер
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/) в строгом режиме (`strict: true`)

## Быстрый старт

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev-сервер
npm run dev

# 3. Открыть в браузере адрес из вывода терминала
# (по умолчанию http://localhost:5173)
```

## Скрипты

| Скрипт           | Назначение                          |
| ---------------- | ----------------------------------- |
| `npm run dev`    | Запуск dev-сервера с hot reload     |
| `npm run build`  | Проверка типов и production-сборка  |
| `npm run preview`| Запуск собранного приложения локально |

## Структура проекта

```
.
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── types.ts                  # тип ThemeType и интерфейсы пропсов
    ├── theme.ts                  # палитры светлой и тёмной темы
    ├── index.tsx                 # точка входа
    ├── index.css                 # глобальные стили
    ├── App.tsx                   # состояние темы и переключатель
    ├── hoc/
    │   └── withTheme.tsx         # реализация HOC
    └── components/
        └── ThemedButton.tsx      # пример компонента под withTheme
```

## Как устроена тема

1. **Источник правды — `App.tsx`.** Состояние `theme: ThemeType` со значением `'light' | 'dark'` хранится в родителе.
2. **Передача вниз.** Тема передаётся как обычный проп: `<ThemedButton theme={theme} ... />`.
3. **HOC `withTheme`.** Возвращает новый компонент, который:
   - принимает все пропсы, включая `theme`;
   - прокидывает их в оборачиваемый компонент без изменений;
   - выставляет `displayName` вида `withTheme(ThemedButton)`;
   - использует `React.forwardRef` внутри, поэтому рефы не теряются.
4. **Применение.** `ThemedButton` берёт значения цветов из объекта `themeStyles[theme]` и подставляет их в инлайн-стили — при смене пропа стили обновляются автоматически.

## Как добавить свой тематический компонент

```tsx
import { withTheme } from '../hoc/withTheme';
import type { ThemeType } from '../types';

interface MyWidgetProps {
  theme: ThemeType;   // обязательный проп от HOC
  title: string;
}

export const MyWidget = withTheme(function MyWidget({
  theme,
  title
}: MyWidgetProps) {
  return <div data-theme={theme}>{title}</div>;
});
```

Затем в `App` передайте `<MyWidget theme={theme} title="Привет" />` — тема обновится автоматически.
