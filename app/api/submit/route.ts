import { NextResponse } from 'next/server';

// Google Apps Script Web App URL
// ВАЖНО: Замените на ваш URL после развёртывания Apps Script
const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL || '';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const { fullName, email, phone, timestamp } = body;

    // Validate required fields
    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { error: 'Все поля обязательны для заполнения' },
        { status: 400 }
      );
    }

    // If Google Script URL is not configured, log and return success
    // (useful for development/testing)
    if (!GOOGLE_SCRIPT_URL) {
      console.log('Form submission (no Google Script configured):', {
        fullName,
        email,
        phone,
        timestamp,
      });
      
      // В режиме разработки без настроенного скрипта
      // возвращаем успех для тестирования UI
      return NextResponse.json({ 
        success: true, 
        message: 'Данные получены (тестовый режим)' 
      });
    }

    // Send data to Google Apps Script
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName,
        email,
        phone,
        timestamp,
        // Дополнительные данные
        source: 'invitation-website',
        userAgent: request.headers.get('user-agent') || 'unknown',
      }),
    });

    if (!response.ok) {
      throw new Error(`Google Script responded with status: ${response.status}`);
    }

    const result = await response.json();
    
    return NextResponse.json({ 
      success: true, 
      message: 'Данные успешно сохранены' 
    });

  } catch (error) {
    console.error('Error submitting form:', error);
    
    return NextResponse.json(
      { error: 'Произошла ошибка при сохранении данных' },
      { status: 500 }
    );
  }
}

// Обработка OPTIONS запросов для CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
