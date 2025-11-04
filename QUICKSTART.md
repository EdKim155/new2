# Быстрый старт

## За 5 минут до первого запуска

### 1. Установите зависимости
```bash
npm install
```

### 2. Настройте Google Sheets

**А) Создайте Service Account:**
- Перейдите на https://console.cloud.google.com/
- Создайте проект → Включите Google Sheets API
- Создайте Service Account → Скачайте JSON-ключ

**Б) Создайте Google Таблицу:**
- Создайте на https://sheets.google.com/
- Лист назовите "Responses"
- Поделитесь с email из JSON-ключа (поле `client_email`)

### 3. Создайте файл .env

```bash
cp .env.example .env
nano .env
```

Вставьте данные из JSON-файла:

```env
GOOGLE_PROJECT_ID=your-project-id
GOOGLE_CLIENT_EMAIL=your-email@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
SPREADSHEET_ID=ваш-id-из-url-таблицы
SHEET_NAME=Responses
PORT=3000
NODE_ENV=production
```

### 4. Запустите сервер

```bash
npm start
```

### 5. Откройте в браузере

```
http://localhost:3000
```

## Что дальше?

- ✅ Протестируйте форму (заполните и отправьте)
- ✅ Проверьте данные в Google Таблице
- ✅ Прочитайте `README.md` для деплоя на сервер
- ✅ Прочитайте `SETUP_GUIDE.md` для детальной настройки
- ✅ Прочитайте `TESTING.md` для полного тестирования
- ✅ Прочитайте `CUSTOMIZATION.md` для изменения дизайна

## Возникли проблемы?

### Ошибка "GOOGLE_PRIVATE_KEY is not defined"
→ Проверьте файл `.env`, убедитесь что ключ в кавычках

### Ошибка "Failed to write to Google Sheets"
→ Проверьте права доступа к таблице для Service Account

### Порт 3000 занят
→ Измените `PORT=3001` в файле `.env`

---

**Нужна помощь?** Откройте `README.md` для полной документации
