/**
 * ============================================================
 * GOOGLE APPS SCRIPT ДЛЯ ПРИГЛАШЕНИЯ НА ЮБИЛЕЙ
 * ============================================================
 * 
 * Этот скрипт принимает данные из формы на сайте
 * и записывает их в Google Таблицу.
 * 
 * ИНСТРУКЦИЯ ПО НАСТРОЙКЕ:
 * 
 * 1. Откройте Google Таблицу:
 *    https://docs.google.com/spreadsheets/d/1Dc0NtqVmVEIseRu_T1Fm_-0rOCbww9dTauFTEMUcUYQ/edit
 * 
 * 2. Перейдите в меню: Расширения → Apps Script
 * 
 * 3. Удалите весь код в редакторе и вставьте этот скрипт
 * 
 * 4. Сохраните проект (Ctrl+S или File → Save)
 * 
 * 5. Нажмите "Развернуть" → "Новое развёртывание"
 * 
 * 6. Выберите тип: "Веб-приложение"
 * 
 * 7. Настройте:
 *    - Описание: "Форма приглашения на юбилей"
 *    - Выполнять как: "Я"
 *    - Кто имеет доступ: "Все"
 * 
 * 8. Нажмите "Развернуть" и скопируйте URL веб-приложения
 * 
 * 9. Добавьте этот URL в переменную окружения GOOGLE_SCRIPT_URL
 *    в настройках Vercel
 * 
 * ============================================================
 */

// ID вашей таблицы (уже настроен для вашей таблицы)
const SPREADSHEET_ID = '1Dc0NtqVmVEIseRu_T1Fm_-0rOCbww9dTauFTEMUcUYQ';

// Название листа, куда записывать данные
const SHEET_NAME = 'Список гостей, Маштаков В.А.';

/**
 * Обработка POST запросов от сайта
 */
function doPost(e) {
  try {
    // Парсим данные из запроса
    const data = JSON.parse(e.postData.contents);
    
    // Открываем таблицу
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    // Если листа нет, создаём его с заголовками
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Дата/Время',
        'ФИО',
        'Email',
        'Телефон',
        'Источник'
      ]);
      
      // Форматируем заголовки
      const headerRange = sheet.getRange(1, 1, 1, 5);
      headerRange.setBackground('#d4af37');
      headerRange.setFontColor('#ffffff');
      headerRange.setFontWeight('bold');
      
      // Замораживаем первую строку
      sheet.setFrozenRows(1);
      
      // Устанавливаем ширину колонок
      sheet.setColumnWidth(1, 150); // Дата/Время
      sheet.setColumnWidth(2, 250); // ФИО
      sheet.setColumnWidth(3, 200); // Email
      sheet.setColumnWidth(4, 150); // Телефон
      sheet.setColumnWidth(5, 100); // Источник
    }
    
    // Форматируем timestamp для читабельности
    const timestamp = data.timestamp 
      ? formatTimestamp(data.timestamp)
      : Utilities.formatDate(new Date(), 'Asia/Almaty', 'dd.MM.yyyy HH:mm:ss');
    
    // Подготовка телефона: защищаем от интерпретации как формулы в Google Sheets
    const safePhone = sanitizeForSheets(data.phone || '');

    // Добавляем новую строку с данными
    sheet.appendRow([
      timestamp,
      data.fullName || '',
      data.email || '',
      safePhone,
      data.source || 'website'
    ]);
    
    // Отправляем уведомление на email (опционально)
    // sendNotificationEmail(data);
    
    // Возвращаем успешный ответ
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: true, 
        message: 'Данные успешно записаны' 
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Логируем ошибку
    console.error('Error in doPost:', error);
    
    // Возвращаем ошибку
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: false, 
        error: error.toString() 
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Обработка GET запросов (для тестирования)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ 
      status: 'ok', 
      message: 'Скрипт работает. Используйте POST для отправки данных.' 
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Форматирование ISO timestamp в читаемый формат
 */
function formatTimestamp(isoString) {
  try {
    const date = new Date(isoString);
    return Utilities.formatDate(date, 'Asia/Almaty', 'dd.MM.yyyy HH:mm:ss');
  } catch (e) {
    return isoString;
  }
}

/**
 * Защита от формульной интерпретации и ошибок #ERROR!
 * Добавляем ведущий апостроф для значений, которые Sheets может трактовать как формулу.
 */
function sanitizeForSheets(value) {
  const text = String(value || '').trim();
  if (!text) return '';

  if (/^[=+\-@]/.test(text)) {
    return "'" + text;
  }

  return text;
}

/**
 * Отправка уведомления на email (опционально)
 * Раскомментируйте вызов в doPost(), если нужны уведомления
 */
function sendNotificationEmail(data) {
  const recipient = 'your-email@example.com'; // Замените на ваш email
  const subject = '🎉 Новое подтверждение на юбилей В.А. Маштакова';
  
  const body = `
Получено новое подтверждение участия!

ФИО: ${data.fullName}
Email: ${data.email}
Телефон: ${data.phone}
Время: ${data.timestamp}

---
Это автоматическое уведомление от формы приглашения.
  `;
  
  MailApp.sendEmail(recipient, subject, body);
}

/**
 * Тестовая функция для проверки работы скрипта
 * Запустите её вручную из редактора для тестирования
 */
function testScript() {
  const testData = {
    postData: {
      contents: JSON.stringify({
        fullName: 'Тестов Тест Тестович',
        email: 'test@example.com',
        phone: '+7 (777) 123-45-67',
        timestamp: new Date().toISOString(),
        source: 'test',
        userAgent: 'Test Script'
      })
    }
  };
  
  const result = doPost(testData);
  console.log('Test result:', result.getContent());
}
