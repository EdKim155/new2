require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { appendToSheet } = require('./googleSheets');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

const VALID_ANSWERS = ['ДА', 'НЕТ', 'ВОЗДЕРЖИВАЮСЬ'];

function validateVoteData(data) {
  const errors = [];

  if (!data.lastName || typeof data.lastName !== 'string' || data.lastName.trim() === '') {
    errors.push('Фамилия обязательна для заполнения');
  }

  if (!data.firstName || typeof data.firstName !== 'string' || data.firstName.trim() === '') {
    errors.push('Имя обязательно для заполнения');
  }

  if (!data.phone || typeof data.phone !== 'string' || data.phone.trim() === '') {
    errors.push('Телефон обязателен для заполнения');
  } else {
    const phoneDigits = data.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 12) {
      errors.push('Некорректный формат телефона');
    }
  }

  if (!VALID_ANSWERS.includes(data.q1)) {
    errors.push('Необходимо выбрать ответ на вопрос №1');
  }

  if (!VALID_ANSWERS.includes(data.q2)) {
    errors.push('Необходимо выбрать ответ на вопрос №2');
  }

  if (!VALID_ANSWERS.includes(data.q3)) {
    errors.push('Необходимо выбрать ответ на вопрос №3');
  }

  if (data.consentPD !== true) {
    errors.push('Необходимо дать согласие на обработку персональных данных');
  }

  return errors;
}

app.post('/api/vote', async (req, res) => {
  try {
    const voteData = req.body;
    
    const validationErrors = validateVoteData(voteData);
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        error: validationErrors.join('; ')
      });
    }

    const timestamp = new Date().toLocaleString('ru-RU', {
      timeZone: 'Europe/Moscow',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress || 'N/A';
    
    const uuid = generateUUID();

    const rowData = [
      timestamp,
      voteData.lastName.trim(),
      voteData.firstName.trim(),
      voteData.middleName ? voteData.middleName.trim() : '',
      voteData.phone.trim(),
      voteData.q1,
      voteData.q2,
      voteData.q3,
      ip,
      uuid
    ];

    await appendToSheet(rowData);

    console.log(`[${timestamp}] Vote recorded: ${voteData.lastName} ${voteData.firstName} (${uuid})`);

    res.json({ success: true });
  } catch (error) {
    console.error('Error processing vote:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при записи данных. Попробуйте еще раз.'
    });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '../public/index.html'));
});

function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
