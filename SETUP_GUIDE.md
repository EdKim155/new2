# Руководство по настройке и запуску

## Краткая инструкция для заказчика

Это упрощенное руководство для быстрого запуска сайта онлайн-голосования.

### Шаг 1: Подготовка Google Sheets

1. **Создайте Google Cloud проект:**
   - Перейдите на https://console.cloud.google.com/
   - Создайте новый проект (например, "MSBS Voting")
   - Включите "Google Sheets API"

2. **Создайте Service Account:**
   - В разделе "APIs & Services" → "Credentials"
   - Создайте новый Service Account
   - Скачайте JSON-файл с ключами

3. **Создайте Google Таблицу:**
   - Создайте новую таблицу: https://sheets.google.com/
   - Переименуйте лист в "Responses"
   - Добавьте заголовки в первую строку:
     ```
     Дата/время | Фамилия | Имя | Отчество | Телефон | Вопрос №1 | Вопрос №2 | Вопрос №3 | IP-адрес | ID голосования
     ```
   - Поделитесь таблицей с email из JSON-файла (`client_email`)
   - Дайте права "Редактор"

### Шаг 2: Установка на сервер

1. **Установите Node.js** (если еще не установлен):
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Загрузите проект:**
   ```bash
   cd /var/www
   git clone <repository-url> msbs-voting
   cd msbs-voting
   ```

3. **Установите зависимости:**
   ```bash
   npm install --production
   ```

### Шаг 3: Настройка переменных окружения

1. **Создайте файл `.env`:**
   ```bash
   nano .env
   ```

2. **Вставьте следующее содержимое:**
   ```env
   GOOGLE_PROJECT_ID=ваш-project-id
   GOOGLE_CLIENT_EMAIL=ваш-service-account@project.iam.gserviceaccount.com
   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nВаш приватный ключ\n-----END PRIVATE KEY-----\n"
   SPREADSHEET_ID=id-вашей-таблицы
   SHEET_NAME=Responses
   PORT=3000
   NODE_ENV=production
   ```

3. **Важно:**
   - `GOOGLE_PROJECT_ID` - из JSON-файла, поле `project_id`
   - `GOOGLE_CLIENT_EMAIL` - из JSON-файла, поле `client_email`
   - `GOOGLE_PRIVATE_KEY` - из JSON-файла, поле `private_key` (скопируйте целиком!)
   - `SPREADSHEET_ID` - из URL таблицы: `docs.google.com/spreadsheets/d/[ЭТО_ID]/edit`

### Шаг 4: Запуск сервиса

**Вариант А: Простой запуск (для тестирования)**
```bash
npm start
```

**Вариант Б: Запуск с PM2 (рекомендуется для продакшена)**
```bash
# Установите PM2
sudo npm install -g pm2

# Запустите приложение
pm2 start server/index.js --name msbs-voting

# Сохраните конфигурацию
pm2 save

# Автозапуск при перезагрузке сервера
pm2 startup
```

**Полезные команды PM2:**
```bash
pm2 status              # Проверить статус
pm2 logs msbs-voting    # Посмотреть логи
pm2 restart msbs-voting # Перезапустить
pm2 stop msbs-voting    # Остановить
```

### Шаг 5: Настройка веб-сервера (Nginx)

1. **Создайте конфигурацию Nginx:**
   ```bash
   sudo nano /etc/nginx/sites-available/msbs-voting
   ```

2. **Вставьте конфигурацию:**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com www.your-domain.com;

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

3. **Активируйте конфигурацию:**
   ```bash
   sudo ln -s /etc/nginx/sites-available/msbs-voting /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

### Шаг 6: Настройка SSL (HTTPS)

```bash
# Установите Certbot
sudo apt install certbot python3-certbot-nginx

# Получите SSL сертификат
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Сертификат будет автоматически обновляться
```

### Шаг 7: Проверка работы

1. Откройте браузер и перейдите на ваш домен
2. Заполните тестовую форму
3. Проверьте, что данные появились в Google Таблице
4. Проверьте отображение на мобильном устройстве

## Решение проблем

### Сервер не запускается

```bash
# Проверьте логи
pm2 logs msbs-voting

# Или если запускали напрямую
node server/index.js
```

Типичные ошибки:
- **"GOOGLE_PRIVATE_KEY is not defined"** - проверьте файл `.env`
- **"Failed to write to Google Sheets"** - проверьте права доступа к таблице
- **"Address already in use"** - порт 3000 занят, измените PORT в `.env`

### Данные не записываются в таблицу

1. Проверьте, что Service Account имеет доступ к таблице
2. Проверьте, что SPREADSHEET_ID правильный
3. Проверьте, что название листа совпадает (по умолчанию "Responses")
4. Посмотрите логи: `pm2 logs msbs-voting`

### Форма не отправляется

1. Откройте консоль браузера (F12)
2. Проверьте вкладку Network - есть ли ошибки
3. Проверьте, что все обязательные поля заполнены
4. Проверьте, что стоит галочка согласия на обработку данных

## Обновление сайта

Если нужно обновить код:

```bash
cd /var/www/msbs-voting
git pull
npm install --production
pm2 restart msbs-voting
```

## Изменение текстов вопросов

Если нужно изменить текст вопросов или другой контент:

1. Откройте файл: `nano public/index.html`
2. Найдите нужный текст и измените его
3. Сохраните файл (Ctrl+X, Y, Enter)
4. Перезапустите: `pm2 restart msbs-voting`

Не нужно пересобирать проект - изменения применятся сразу.

## Мониторинг

### Просмотр логов в реальном времени
```bash
pm2 logs msbs-voting --lines 100
```

### Проверка использования ресурсов
```bash
pm2 monit
```

### Просмотр статистики
```bash
pm2 status
```

## Контакты для поддержки

При возникновении проблем:
1. Проверьте логи сервера
2. Проверьте доступность Google Sheets
3. Обратитесь к разработчику с описанием проблемы и логами

---

**Важно:** После настройки убедитесь, что файл `.env` защищен и недоступен через веб-сервер!

```bash
chmod 600 .env
```
