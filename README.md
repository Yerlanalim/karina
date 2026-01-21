# 🎂 Приглашение на 70-летие В.А. Маштакова

Элегантный сайт-приглашение на юбилей с формой подтверждения участия и интеграцией с Google Таблицами.

![Preview](og-template.html)

## ✨ Особенности

- 🎨 **Премиум-дизайн** — элегантный тёмный стиль с золотыми акцентами
- 🏔️ **Алматинская тематика** — горы, казахские орнаменты
- 📱 **Адаптивный** — отлично выглядит на любых устройствах
- 💬 **WhatsApp-ready** — красивое превью при отправке ссылки
- 📊 **Google Sheets** — данные автоматически записываются в таблицу
- ⚡ **Быстрый** — статическая генерация через Next.js
- 🆓 **Бесплатный хостинг** — Vercel

## 🚀 Быстрый старт

### 1. Клонируйте репозиторий

```bash
git clone https://github.com/YOUR_USERNAME/jubilee-invitation.git
cd jubilee-invitation
npm install
```

### 2. Настройте Google Apps Script

См. подробную инструкцию в [DEPLOY.md](DEPLOY.md)

### 3. Разверните на Vercel

```bash
vercel
```

## 📁 Структура проекта

```
jubilee-invitation/
├── app/
│   ├── api/submit/route.ts  # API для формы
│   ├── globals.css          # Стили
│   ├── layout.tsx           # Layout с OG-тегами
│   └── page.tsx             # Главная страница
├── components/
│   └── InvitationForm.tsx   # Компонент формы
├── public/
│   └── og-image.jpg         # Изображение для WhatsApp (создать!)
├── google-apps-script.js    # Скрипт для Google Sheets
├── og-template.html         # Шаблон для создания OG-изображения
├── DEPLOY.md               # Подробная инструкция
└── README.md               # Этот файл
```

## 🎨 Кастомизация

### Цвета

Основные цвета определены в `tailwind.config.ts`:

- `midnight` — основной тёмный фон (#0a0a12)
- `gold` — золотые акценты (#d4af37)
- `cream` — светлый текст (#f5f0e8)

### Шрифты

- **Cormorant Garamond** — для заголовков
- **Playfair Display** — для акцентов
- **Source Sans 3** — для основного текста

### Изменение контента

Основной контент находится в `app/page.tsx`:
- Текст приглашения
- Дата и время
- Адрес
- Контактная информация

## 📋 Чеклист перед запуском

- [ ] Настроен Google Apps Script
- [ ] Добавлена переменная `GOOGLE_SCRIPT_URL` в Vercel
- [ ] Создано и загружено изображение `og-image.jpg`
- [ ] Протестирована форма
- [ ] Проверено превью в WhatsApp

## 🛠️ Технологии

- [Next.js 16](https://nextjs.org/) — React-фреймворк
- [Tailwind CSS](https://tailwindcss.com/) — Стилизация
- [TypeScript](https://typescriptlang.org/) — Типизация
- [Vercel](https://vercel.com/) — Хостинг
- [Google Apps Script](https://script.google.com/) — Интеграция с Sheets

## 📞 Поддержка

По техническим вопросам обращайтесь к разработчику.

---

**С теплом и ожиданием встречи! 🎉**
