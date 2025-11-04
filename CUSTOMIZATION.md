# Руководство по кастомизации

Это руководство поможет вам внести изменения в сайт голосования под ваши нужды.

## Изменение текстов

### Заголовки и подзаголовки

Файл: `public/index.html`

Найдите и измените:

```html
<!-- Основной заголовок -->
<h1 class="main-title">Голосование Отчетно-выборного Общего собрания<br>РОО «Московский Союз бильярдного спорта»</h1>

<!-- Подзаголовок -->
<p class="subtitle">Просим вас заполнить форму для участия в голосовании.</p>
```

### Вопросы голосования

Файл: `public/index.html`

Пример изменения вопроса №1:

```html
<div class="question-block">
    <h3 class="question-title">Вопрос №1. Новый заголовок вопроса</h3>
    <p class="question-text">Новый текст вопроса.</p>
    <!-- Радиокнопки остаются без изменений -->
</div>
```

### Текст согласия на обработку ПД

Файл: `public/index.html`

```html
<p class="consent-text">Заполнением данной анкеты Вы даете свое согласие на сбор информации и обработку персональных данных.</p>
```

### Сообщение благодарности

Файл: `public/index.html`

```html
<h2 class="thank-you-title">Спасибо, что прошли голосование.</h2>
<p class="thank-you-text">Ваш голос успешно зарегистрирован.</p>
```

## Изменение дизайна

### Цветовая схема

Файл: `public/styles.css`

Найдите секцию `:root` в начале файла:

```css
:root {
    --color-green-dark: #0B4D2C;      /* Темно-зеленый */
    --color-green-medium: #1A5D3A;    /* Средне-зеленый */
    --color-green-light: #2E7D32;     /* Светло-зеленый */
    --color-brown-dark: #3E2723;      /* Темно-коричневый */
    --color-brown-medium: #5D4037;    /* Средне-коричневый */
    --color-gold: #D4AF37;            /* Золотистый */
    --color-white: #FFFFFF;           /* Белый */
    --color-gray-light: #F5F5F5;      /* Светло-серый */
    --color-gray-medium: #E0E0E0;     /* Средне-серый */
    --color-text: #212121;            /* Цвет текста */
    --color-text-light: #757575;      /* Светлый текст */
    --color-error: #D32F2F;           /* Цвет ошибки */
    --color-success: #4CAF50;         /* Цвет успеха */
}
```

Измените значения цветов на свои (используйте hex-коды).

### Добавление логотипа

#### Вариант 1: Заменить SVG-заглушку

Файл: `public/index.html`

Замените блок `.logo-placeholder` на:

```html
<div class="logo-placeholder">
    <img src="/path/to/your/logo.png" alt="Логотип МСБС" style="max-width: 120px; height: auto;">
</div>
```

Поместите файл логотипа в папку `public/`.

#### Вариант 2: Использовать внешний URL

```html
<div class="logo-placeholder">
    <img src="https://example.com/logo.png" alt="Логотип МСБС" style="max-width: 120px; height: auto;">
</div>
```

### Изменение шрифтов

Файл: `public/styles.css`

Добавьте импорт Google Fonts в начало файла:

```css
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');
```

Затем измените `font-family` в `body`:

```css
body {
    font-family: 'Montserrat', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    /* ... */
}
```

## Добавление/удаление полей формы

### Добавление нового поля

Файл: `public/index.html`

Добавьте новое поле после существующих:

```html
<div class="form-group">
    <label for="organization" class="form-label">Организация <span class="required">*</span></label>
    <input type="text" id="organization" name="organization" class="form-input" required>
    <span class="error-message" id="organizationError"></span>
</div>
```

Файл: `public/script.js`

Добавьте валидацию в функцию `validateForm()`:

```javascript
const organization = document.getElementById('organization');
const organizationError = document.getElementById('organizationError');
if (!organization.value.trim()) {
    organizationError.textContent = 'Организация обязательна для заполнения';
    organization.classList.add('error');
    isValid = false;
} else {
    organizationError.textContent = '';
    organization.classList.remove('error');
}
```

Добавьте поле в `formData` в функции `handleSubmit()`:

```javascript
const formData = {
    // ... существующие поля
    organization: document.getElementById('organization').value.trim(),
};
```

Файл: `server/index.js`

Добавьте валидацию:

```javascript
if (!data.organization || typeof data.organization !== 'string' || data.organization.trim() === '') {
    errors.push('Организация обязательна для заполнения');
}
```

Добавьте в `rowData`:

```javascript
const rowData = [
    timestamp,
    voteData.lastName.trim(),
    voteData.firstName.trim(),
    voteData.middleName ? voteData.middleName.trim() : '',
    voteData.organization.trim(),  // Новое поле
    voteData.phone.trim(),
    // ... остальные поля
];
```

**Не забудьте обновить заголовки в Google Таблице!**

### Удаление поля "Отчество"

Если поле не нужно, просто удалите соответствующий блок из `public/index.html` и уберите его из обработки в backend.

## Изменение вопросов

### Изменение количества вопросов

#### Добавление 4-го вопроса

Файл: `public/index.html`

Скопируйте блок вопроса и измените номера:

```html
<div class="question-block">
    <h3 class="question-title">Вопрос №4. Ваш заголовок</h3>
    <p class="question-text">Текст вопроса.</p>
    
    <div class="radio-group">
        <label class="radio-label">
            <input type="radio" name="q4" value="ДА" class="form-radio" required>
            <span class="radio-custom"></span>
            <span class="radio-text">ДА</span>
        </label>
        <label class="radio-label">
            <input type="radio" name="q4" value="НЕТ" class="form-radio">
            <span class="radio-custom"></span>
            <span class="radio-text">НЕТ</span>
        </label>
        <label class="radio-label">
            <input type="radio" name="q4" value="ВОЗДЕРЖИВАЮСЬ" class="form-radio">
            <span class="radio-custom"></span>
            <span class="radio-text">ВОЗДЕРЖИВАЮСЬ</span>
        </label>
    </div>
    <span class="error-message" id="q4Error"></span>
</div>
```

Добавьте валидацию и обработку в `script.js` и `server/index.js` аналогично существующим вопросам.

#### Удаление вопроса

Просто удалите соответствующий блок из HTML и обновите backend.

### Изменение вариантов ответа

Если нужны другие варианты (не ДА/НЕТ/ВОЗДЕРЖИВАЮСЬ):

```html
<label class="radio-label">
    <input type="radio" name="q1" value="ВАРИАНТ_1" class="form-radio" required>
    <span class="radio-custom"></span>
    <span class="radio-text">Вариант 1</span>
</label>
<label class="radio-label">
    <input type="radio" name="q1" value="ВАРИАНТ_2" class="form-radio">
    <span class="radio-custom"></span>
    <span class="radio-text">Вариант 2</span>
</label>
```

Обновите `VALID_ANSWERS` в `server/index.js`:

```javascript
const VALID_ANSWERS = ['ВАРИАНТ_1', 'ВАРИАНТ_2', 'ВАРИАНТ_3'];
```

## Добавление аналитики

### Google Analytics

Добавьте в `<head>` файла `public/index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Яндекс.Метрика

Добавьте в `<head>` файла `public/index.html`:

```html
<!-- Yandex.Metrika counter -->
<script type="text/javascript" >
   (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
   m[i].l=1*new Date();
   for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
   k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
   (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

   ym(COUNTER_ID, "init", {
        clickmap:true,
        trackLinks:true,
        accurateTrackBounce:true
   });
</script>
```

## Ограничение на повторное голосование

### По IP-адресу

Добавьте проверку в `server/index.js`:

```javascript
// Хранилище IP (в продакшене используйте Redis или БД)
const votedIPs = new Set();

app.post('/api/vote', async (req, res) => {
    const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    
    if (votedIPs.has(ip)) {
        return res.status(400).json({
            success: false,
            error: 'Вы уже проголосовали'
        });
    }
    
    // ... остальной код
    
    votedIPs.add(ip);
    // ...
});
```

### По телефону

Перед записью проверяйте в Google Sheets, есть ли уже запись с таким телефоном.

## Отправка email-уведомлений

Установите nodemailer:

```bash
npm install nodemailer
```

Добавьте в `server/index.js`:

```javascript
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// После успешной записи в Google Sheets
await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: 'admin@example.com',
    subject: 'Новое голосование',
    text: `Новое голосование от ${voteData.lastName} ${voteData.firstName}`
});
```

## Экспорт результатов в PDF

Можно использовать библиотеки типа `pdfkit` или `puppeteer` для генерации PDF-отчетов из данных Google Sheets.

## Многоязычность

Создайте файлы переводов и используйте JavaScript для переключения языка:

```javascript
const translations = {
    ru: {
        title: 'Голосование',
        submit: 'Отправить'
    },
    en: {
        title: 'Voting',
        submit: 'Submit'
    }
};
```

## Темная тема

Добавьте переключатель темы и CSS-переменные для темной темы:

```css
[data-theme="dark"] {
    --color-white: #121212;
    --color-text: #FFFFFF;
    /* ... другие цвета */
}
```

## После изменений

1. Сохраните все файлы
2. Перезапустите сервер: `pm2 restart msbs-voting`
3. Очистите кеш браузера (Ctrl+F5)
4. Проверьте изменения

---

Если вам нужна помощь с кастомизацией, обращайтесь к разработчику с описанием желаемых изменений.
