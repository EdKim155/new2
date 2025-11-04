# Список файлов проекта

## 📂 Структура и назначение файлов

### Корневая директория

#### Конфигурационные файлы

| Файл | Назначение |
|------|-----------|
| `package.json` | Зависимости проекта и скрипты запуска |
| `package-lock.json` | Точные версии зависимостей (автогенерируемый) |
| `.gitignore` | Файлы и папки, игнорируемые Git |
| `.env.example` | Шаблон переменных окружения |

#### Документация

| Файл | Описание | Для кого |
|------|----------|----------|
| `README.md` | Полная документация проекта | Разработчики, администраторы |
| `PROJECT_OVERVIEW.md` | Обзор проекта и соответствие ТЗ | Заказчик, менеджеры |
| `QUICKSTART.md` | Быстрый старт за 5 минут | Все пользователи |
| `SETUP_GUIDE.md` | Детальное руководство по установке | Администраторы, DevOps |
| `TESTING.md` | Тест-кейсы и руководство по тестированию | QA, тестировщики |
| `CUSTOMIZATION.md` | Руководство по изменению дизайна/функционала | Разработчики |
| `FILES_OVERVIEW.md` | Этот файл - описание структуры | Все пользователи |

### 📁 server/ - Backend

| Файл | Размер | Назначение |
|------|--------|-----------|
| `index.js` | ~4KB | Основной файл сервера Express |
| `googleSheets.js` | ~3KB | Модуль интеграции с Google Sheets API |

#### server/index.js содержит:
- Express сервер
- API endpoint `/api/vote`
- API endpoint `/health`
- Валидация входящих данных
- Обработка ошибок
- Генерация UUID для голосований
- Статическая раздача файлов из public/

#### server/googleSheets.js содержит:
- Инициализация Google Sheets API
- Функция `appendToSheet()` - добавление строки в таблицу
- Функция `initializeSheetHeaders()` - создание заголовков
- Обработка ошибок Google API

### 📁 public/ - Frontend

| Файл | Размер | Назначение |
|------|--------|-----------|
| `index.html` | ~10KB | Главная страница голосования |
| `styles.css` | ~12KB | Стили и адаптивный дизайн |
| `script.js` | ~7KB | Клиентская логика и валидация |

#### public/index.html содержит:
- Шапку с логотипом и заголовком
- Форму анкетных данных (ФИО, телефон)
- Блок согласия на обработку ПД
- Три вопроса голосования с радиокнопками
- Кнопку отправки с индикатором загрузки
- Экран благодарности
- SVG-иконки (логотип-заглушка, галочка успеха)

#### public/styles.css содержит:
- CSS-переменные для цветовой схемы
- Стили для всех элементов формы
- Адаптивный дизайн (media queries)
- Анимации и переходы
- Стили для радиокнопок и чекбоксов
- Тематика бильярда (зеленый, коричневый, золотой)
- Responsive breakpoints: 768px, 480px

#### public/script.js содержит:
- Инициализация обработчиков событий
- Валидация формы на клиенте
- Форматирование номера телефона
- Отправка данных на сервер (fetch API)
- Показ/скрытие сообщений об ошибках
- Отображение экрана благодарности
- Индикатор загрузки при отправке

## 📊 Статистика проекта

### Код

```
Frontend:
- HTML: ~300 строк
- CSS: ~550 строк
- JavaScript (client): ~200 строк

Backend:
- JavaScript (server): ~150 строк

Документация:
- Markdown: ~1500 строк
```

### Зависимости

**Production:**
- express (Web framework)
- dotenv (Environment variables)
- googleapis (Google Sheets API)
- cors (CORS middleware)

**Development:**
- nodemon (Auto-restart server)

## 🔍 Ключевые функции по файлам

### Валидация данных

**Frontend (script.js):**
```javascript
function validateForm()
- Проверка обязательных полей
- Валидация формата телефона (10-12 цифр)
- Проверка выбора ответов на вопросы
- Проверка согласия на обработку ПД
```

**Backend (server/index.js):**
```javascript
function validateVoteData(data)
- Проверка наличия полей
- Валидация типов данных
- Проверка допустимых значений ответов
- Валидация формата телефона
```

### Отправка данных

**Поток данных:**
1. Пользователь заполняет форму
2. Frontend валидирует (script.js)
3. AJAX запрос на `/api/vote` (script.js)
4. Backend валидирует (server/index.js)
5. Запись в Google Sheets (server/googleSheets.js)
6. Ответ клиенту
7. Показ экрана благодарности (script.js)

### Форматы данных

**JSON запрос к API:**
```json
{
  "lastName": "string",
  "firstName": "string",
  "middleName": "string (optional)",
  "phone": "string",
  "q1": "ДА | НЕТ | ВОЗДЕРЖИВАЮСЬ",
  "q2": "ДА | НЕТ | ВОЗДЕРЖИВАЮСЬ",
  "q3": "ДА | НЕТ | ВОЗДЕРЖИВАЮСЬ",
  "consentPD": true
}
```

**Строка в Google Sheets:**
```
[timestamp, lastName, firstName, middleName, phone, q1, q2, q3, ip, uuid]
```

## 🎨 Дизайн-система

### Цвета (CSS variables)

```css
Основные:
--color-green-dark: #0B4D2C
--color-green-medium: #1A5D3A
--color-green-light: #2E7D32

Дополнительные:
--color-brown-dark: #3E2723
--color-brown-medium: #5D4037
--color-gold: #D4AF37

Нейтральные:
--color-white: #FFFFFF
--color-gray-light: #F5F5F5
--color-gray-medium: #E0E0E0

Служебные:
--color-text: #212121
--color-text-light: #757575
--color-error: #D32F2F
--color-success: #4CAF50
```

### Компоненты UI

- Форма ввода (input)
- Радиокнопки (radio)
- Чекбокс (checkbox)
- Кнопка отправки (button)
- Сообщения об ошибках (error-message)
- Индикатор загрузки (spinner)
- Экран благодарности (thank-you-screen)

## 📝 Переменные окружения

**Обязательные:**
```env
GOOGLE_PROJECT_ID          # ID проекта Google Cloud
GOOGLE_CLIENT_EMAIL        # Email Service Account
GOOGLE_PRIVATE_KEY         # Приватный ключ (с \n)
SPREADSHEET_ID             # ID Google Таблицы
SHEET_NAME                 # Название листа (по умолчанию: Responses)
```

**Опциональные:**
```env
PORT                       # Порт сервера (по умолчанию: 3000)
NODE_ENV                   # Окружение (development/production)
```

## 🚀 Команды запуска

```bash
npm install                # Установка зависимостей
npm start                  # Запуск в продакшн-режиме
npm run dev                # Запуск в режиме разработки (с nodemon)
```

## 📦 Что НЕ включено в репозиторий

❌ `node_modules/` - устанавливаются через npm install
❌ `.env` - создается на основе .env.example
❌ Логотип организации - нужно добавить отдельно
❌ SSL-сертификаты - создаются через Let's Encrypt
❌ Конфиги Nginx/Apache - создаются при деплое

## ✅ Готово к использованию

Все файлы созданы и протестированы:
- ✅ Backend полностью функционален
- ✅ Frontend адаптивен и валидирует данные
- ✅ Интеграция с Google Sheets реализована
- ✅ Документация полная и подробная
- ✅ Код следует best practices
- ✅ Проект готов к деплою

## 📖 С чего начать?

1. **Для быстрого теста:** → `QUICKSTART.md`
2. **Для понимания проекта:** → `PROJECT_OVERVIEW.md`
3. **Для установки на сервер:** → `SETUP_GUIDE.md`
4. **Для тестирования:** → `TESTING.md`
5. **Для изменения дизайна:** → `CUSTOMIZATION.md`
6. **Для полной информации:** → `README.md`

---

**Все файлы готовы к использованию!**
