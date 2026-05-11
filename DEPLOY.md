# Деплой сайта Xlorophine Portfolio

## Вариант 1: Netlify (Рекомендуется)

### Шаги:
1. **Создай GitHub репозиторий**
   - Зарегистрируйся на https://github.com
   - Создай новый репозиторий (например: `xlorophine-portfolio`)
   - Загрузи файлы сайта в репозиторий

2. **Подключи к Netlify**
   - Зарегистрируйся на https://netlify.com
   - Нажми "Add new site" → "Import an existing project"
   - Выбери GitHub и подключи репозиторий
   - Нажми "Deploy site"

3. **Подключи домен (бесплатно)**
   - В Netlify: Site settings → Domain management
   - Купи домен (например, на Namecheap или REG) или используй бесплатный `.netlify.app`
   - Добавь свой домен

## Вариант 2: Vercel

### Шаги:
1. Зарегистрируйся на https://vercel.com
2. Нажми "Add New Project"
3. Импортируй из GitHub
4. Нажми Deploy

## Вариант 3: GitHub Pages (полностью бесплатно)

### Шаги:
1. Зайди в репозиторий на GitHub
2. Settings → Pages
3. Выбери branch `main` и папку `/ (root)`
4. Сохрани — сайт будет доступен на `твой-ник.github.io/репозиторий`

## Структура файлов для загрузки:
```
xlorophine-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── SPEC.md
```

## Быстрый старт без Git:

1. **Перейди на https://netlify.com**
2. **Нажми "Drag and drop your site folder here"**
3. **Загрузи папку с файлами сайта**
4. **Получи ссылку вида: `site-name.netlify.app`**

## После деплоя:
- Все ссылки Discord/Telegram будут работать
- Сайт будет доступен 24/7
- Можно подключить свой домен бесплатно