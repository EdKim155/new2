const { google } = require('googleapis');

let sheets;
let auth;

function initializeGoogleSheets() {
  if (auth) {
    return;
  }

  const privateKey = process.env.GOOGLE_PRIVATE_KEY
    ? process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n')
    : undefined;

  if (!privateKey || !process.env.GOOGLE_CLIENT_EMAIL) {
    throw new Error('Google Sheets credentials not configured. Please check .env file.');
  }

  auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: privateKey,
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  sheets = google.sheets({ version: 'v4', auth });
}

async function appendToSheet(rowData) {
  try {
    initializeGoogleSheets();

    const spreadsheetId = process.env.SPREADSHEET_ID;
    const sheetName = process.env.SHEET_NAME || 'Responses';

    if (!spreadsheetId) {
      throw new Error('SPREADSHEET_ID not configured');
    }

    const response = await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${sheetName}!A:J`,
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [rowData],
      },
    });

    console.log(`Row appended to sheet: ${response.data.updates.updatedRange}`);
    return response.data;
  } catch (error) {
    console.error('Error appending to Google Sheet:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
    }
    throw new Error('Failed to write to Google Sheets');
  }
}

async function initializeSheetHeaders() {
  try {
    initializeGoogleSheets();

    const spreadsheetId = process.env.SPREADSHEET_ID;
    const sheetName = process.env.SHEET_NAME || 'Responses';

    if (!spreadsheetId) {
      throw new Error('SPREADSHEET_ID not configured');
    }

    const headers = [
      'Дата/время',
      'Фамилия',
      'Имя',
      'Отчество',
      'Телефон',
      'Вопрос №1',
      'Вопрос №2',
      'Вопрос №3',
      'IP-адрес',
      'ID голосования'
    ];

    const checkResponse = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${sheetName}!A1:J1`,
    });

    if (!checkResponse.data.values || checkResponse.data.values.length === 0) {
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${sheetName}!A1:J1`,
        valueInputOption: 'RAW',
        requestBody: {
          values: [headers],
        },
      });
      console.log('Sheet headers initialized');
    } else {
      console.log('Sheet headers already exist');
    }
  } catch (error) {
    console.error('Error initializing sheet headers:', error.message);
  }
}

module.exports = {
  appendToSheet,
  initializeSheetHeaders
};
