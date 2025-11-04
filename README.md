# Сайт онлайн-голосования РОО «МСБС»

Одностраничный сайт для онлайн-голосования участников Отчетно-выборного Общего собрания РОО «Московский Союз бильярдного спорта».

## Описание

Сайт предоставляет удобную форму для голосования участников собрания с автоматической записью всех данных в Google Таблицу.

### Функциональность

- ✅ Форма с анкетными данными участника (ФИО, телефон)
- ✅ Три вопроса голосования с вариантами ответов (ДА/НЕТ/ВОЗДЕРЖИВАЮСЬ)
- ✅ Автоматическая запись в Google Sheets
- ✅ Валидация данных на frontend и backend
- ✅ Согласие на обработку персональных данных
- ✅ Адаптивный дизайн (десктоп, планшет, мобильные)
- ✅ Экран благодарности после успешной отправки
- ✅ Тематический дизайн в стиле бильярда

## Технологии

- **Backend:** Node.js + Express
- **Frontend:** HTML5 + CSS3 + JavaScript (Vanilla)
- **Интеграция:** Google Sheets API
- **Стиль:** Адаптивный дизайн, тематика бильярда

## Требования

- Node.js версии 14 или выше
- npm или yarn
- Google Cloud Service Account с доступом к Google Sheets API
- Google Таблица для записи результатов

## Установка

### 1. Клонирование репозитория

```bash
git clone <repository-url>
cd msbs-voting-system
```

### 2. Установка зависимостей

```bash
npm install
```

### 3. Настройка Google Sheets API

#### Шаг 1: Создание проекта в Google Cloud

1. Перейдите в [Google Cloud Console](https://console.cloud.google.com/)
2. Создайте новый проект или выберите существующий
3. Перейдите в "APIs & Services" > "Enable APIs and Services"
4. Найдите и включите "Google Sheets API"

#### Шаг 2: Создание Service Account

1. Перейдите в "APIs & Services" > "Credentials"
2. Нажмите "Create Credentials" > "Service Account"
3. Заполните информацию о сервисном аккаунте
4. Нажмите "Create and Continue"
5. Предоставьте роль "Editor" (или минимальные необходимые права)
6. Нажмите "Done"

#### Шаг 3: Создание ключа для Service Account

1. Найдите созданный Service Account в списке
2. Нажмите на него и перейдите во вкладку "Keys"
3. Нажмите "Add Key" > "Create New Key"
4. Выберите формат JSON и нажмите "Create"
5. Файл с ключом будет автоматически загружен

#### Шаг 4: Создание Google Таблицы

1. Создайте новую [Google Таблицу](https://sheets.google.com/)
2. Переименуйте первый лист в "Responses" (или любое другое имя)
3. Скопируйте ID таблицы из URL:
   ```
   https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
   ```
4. Предоставьте доступ сервисному аккаунту:
   - Нажмите "Настроить доступ" в правом верхнем углу
   - Вставьте email сервисного аккаунта (из скачанного JSON-файла, поле `client_email`)
   - Выберите роль "Редактор"
   - Отправьте приглашение

### 4. Настройка переменных окружения

Создайте файл `.env` в корневой директории проекта:

```bash
cp .env.example .env
```

Откройте файл `.env` и заполните следующие переменные из скачанного JSON-файла:

```env
# Google Sheets Configuration
GOOGLE_PROJECT_ID=your-project-id
GOOGLE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"
SPREADSHEET_ID=your-spreadsheet-id
SHEET_NAME=Responses

# Server Configuration
PORT=3000
NODE_ENV=production
```

**Важно:**
- `GOOGLE_PRIVATE_KEY` должен содержать все символы новой строки (`\n`)
- Значение должно быть в двойных кавычках
- Скопируйте значение поля `private_key` из JSON-файла напрямую

### 5. Инициализация заголовков таблицы (опционально)

Если вы хотите автоматически создать заголовки в таблице, добавьте в `server/index.js` перед `app.listen`:

```javascript
const { initializeSheetHeaders } = require('./googleSheets');

// Инициализация заголовков при запуске
initializeSheetHeaders().catch(console.error);
```

Или создайте заголовки вручную в первой строке таблицы:

| A | B | C | D | E | F | G | H | I | J |
|---|---|---|---|---|---|---|---|---|---|
| Дата/время | Фамилия | Имя | Отчество | Телефон | Вопрос №1 | Вопрос №2 | Вопрос №3 | IP-адрес | ID голосования |

## Запуск

### Разработка

```bash
npm run dev
```

Сервер запустится на `http://localhost:3000` с автоматической перезагрузкой при изменении файлов.

### Продакшн

```bash
npm start
```

## Структура проекта

```
msbs-voting-system/
├── server/
│   ├── index.js           # Основной файл сервера
│   └── googleSheets.js    # Модуль работы с Google Sheets API
├── public/
│   ├── index.html         # Главная страница
│   ├── styles.css         # Стили
│   └── script.js          # Клиентская логика
├── .env.example           # Пример переменных окружения
├── .gitignore            # Игнорируемые файлы
├── package.json          # Зависимости проекта
└── README.md             # Документация

```

## Структура данных в Google Таблице

Каждая отправка формы создает новую строку со следующими данными:

| Столбец | Описание | Пример |
|---------|----------|--------|
| A | Дата/время отправки | 15.01.2024 14:30:45 |
| B | Фамилия | Иванов |
| C | Имя | Петр |
| D | Отчество | Сергеевич |
| E | Телефон | +7 999 123-45-67 |
| F | Ответ на вопрос №1 | ДА |
| G | Ответ на вопрос №2 | ВОЗДЕРЖИВАЮСЬ |
| H | Ответ на вопрос №3 | НЕТ |
| I | IP-адрес | 192.168.1.1 |
| J | ID голосования (UUID) | 550e8400-e29b-41d4-a716-446655440000 |

## API Endpoints

### POST /api/vote

Отправка данных голосования.

**Тело запроса:**

```json
{
  "lastName": "Иванов",
  "firstName": "Петр",
  "middleName": "Сергеевич",
  "phone": "+7 999 123-45-67",
  "q1": "ДА",
  "q2": "ВОЗДЕРЖИВАЮСЬ",
  "q3": "НЕТ",
  "consentPD": true
}
```

**Успешный ответ:**

```json
{
  "success": true
}
```

**Ответ при ошибке:**

```json
{
  "success": false,
  "error": "Описание ошибки"
}
```

### GET /health

Проверка состояния сервера.

**Ответ:**

```json
{
  "status": "ok",
  "timestamp": "2024-01-15T14:30:45.123Z"
}
```

## Валидация

### Frontend

- Все обязательные поля должны быть заполнены
- Телефон: 10-12 цифр
- Все три вопроса должны иметь выбранный ответ
- Согласие на обработку персональных данных обязательно

### Backend

- Проверка наличия всех обязательных полей
- Валидация формата телефона
- Проверка допустимых значений ответов (ДА/НЕТ/ВОЗДЕРЖИВАЮСЬ)
- Проверка согласия на обработку персональных данных

## Деплой

### На VPS/Сервер

1. Установите Node.js на сервере
2. Склонируйте репозиторий
3. Установите зависимости: `npm install --production`
4. Создайте файл `.env` с переменными окружения
5. Используйте PM2 для управления процессом:

```bash
npm install -g pm2
pm2 start server/index.js --name msbs-voting
pm2 save
pm2 startup
```

6. Настройте Nginx как reverse proxy:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_cache_bypass $http_upgrade;
    }
}
```

7. Настройте SSL сертификат (Let's Encrypt):

```bash
sudo certbot --nginx -d your-domain.com
```

## Безопасность

- ✅ Все данные передаются через HTTPS
- ✅ Валидация на frontend и backend
- ✅ Service Account для безопасного доступа к Google Sheets
- ✅ Переменные окружения не хранятся в репозитории
- ✅ Согласие на обработку персональных данных
- ✅ Логирование всех операций

## Устранение неполадок

### Ошибка "Failed to write to Google Sheets"

1. Проверьте правильность переменных окружения в `.env`
2. Убедитесь, что Service Account имеет доступ к таблице
3. Проверьте, что Google Sheets API включен в проекте
4. Проверьте формат `GOOGLE_PRIVATE_KEY` (должны быть символы `\n`)

### Ошибка "SPREADSHEET_ID not configured"

Убедитесь, что переменная `SPREADSHEET_ID` указана в файле `.env`

### Форма не отправляется

1. Откройте консоль браузера (F12)
2. Проверьте сетевые запросы во вкладке Network
3. Проверьте логи сервера
4. Убедитесь, что все обязательные поля заполнены

## Поддержка

Для вопросов и предложений обращайтесь к администратору проекта.

## Лицензия

MIT

---

**РОО «Московский Союз бильярдного спорта»**
