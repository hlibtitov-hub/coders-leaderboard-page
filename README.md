# Coders

Учебный проект «Coders» — платформа с задачами по программированию.

## Стек

- React 18 + Vite
- TailwindCSS (светлая/тёмная тема, `darkMode: 'class'`)
- Redux Toolkit (слайсы: `auth`, `theme`, `workspace`)
- React Router v6 (+ `ProtectedRoute`)
- react-hook-form + zod (валидация Sign-up), React state (валидация Sign-in)
- react-split, @uiw/react-codemirror, @uiw/react-markdown-preview, @uiw/react-heat-map, react-icons

## Запуск

```bash
npm install
npm run dev
```

Открой http://localhost:5173

## Страницы

| Путь | Описание |
|---|---|
| `/signin`, `/signup` | Авторизация (с валидацией форм) |
| `/`, `/challenges` | Home: категории, таблица челленджей, trending categories, топ-4 кодеров |
| `/workspace/:challengeId` | Воркспейс: описание (markdown) + редактор кода + тест-кейсы |
| `/leaderboard` | Лидерборд |
| `/profile` | Профиль: форма (аватар, имя, bio), статистика, heatmap |

## Структура

```
src/
├── api/          # (для будущей интеграции с бэкендом)
├── components/   # переиспользуемые компоненты
├── contexts/     # (зарезервировано под кастомные контексты)
├── data/         # дампы данных (dummy data)
├── hooks/        # кастомные хуки
├── pages/        # страницы приложения
└── redux/        # store и слайсы
```

Тема сохраняется в localStorage (опциональное задание) — при перезапуске
браузера восстанавливается последняя конфигурация.
