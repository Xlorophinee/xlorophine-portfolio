# Как загрузить файлы на GitHub репозиторий

## Способ 1: Через браузер (самый простой)

### Шаг 1: Создай репозиторий
1. Зайди на **github.com** и войди в аккаунт
2. Нажми зелёную кнопку **"+"** вверху справа
3. Выбери **"New repository"**
4. Введи имя: `xlorophine-portfolio`
5. Нажми **"Create repository"**

### Шаг 2: Загрузи файлы
1. Откроется страница репозитория
2. Нажми ссылку **"uploading an existing file"** (или "add file" → "upload files")
3. Перетащи файлы из папки `E:\F4ck`:
   - `index.html`
   - папку `css` (внутри должен быть `style.css`)
   - папку `js` (внутри должен быть `main.js`)
4. Нажми зелёную кнопку **"Commit changes"**

## Способ 2: Через Git Bash / Терминал

```bash
# 1. Перейди в папку с сайтом
cd "E:\F4ck"

# 2. Инициализируй Git
git init

# 3. Настрой (замени на свои данные)
git config user.name "Твое Имя"
git config user.email "твой@email.com"

# 4. Добавь файлы
git add .

# 5. Создай коммит
git commit -m "Initial commit - Xlorophine Portfolio"

# 6. Создай главную ветку
git branch -M main

# 7. Подключись к GitHub (замени на свою ссылку)
git remote add origin https://github.com/ТВОЙ_НИК/xlorophine-portfolio.git

# 8. Загрузи на GitHub
git push -u origin main
```

---

## После загрузки на GitHub:

1. Скопируй ссылку на репозиторий (например: `https://github.com/твой-ник/xlorophine-portfolio`)
2. Зайди на **https://app.netlify.com**
3. Нажми **"Add new site"** → **"Import an existing project"**
4. Выбери **GitHub** и свой репозиторий
5. Нажми **"Deploy site"**

Готово! Через 1-2 минуты сайт будет доступен на `*.netlify.app` 🚀