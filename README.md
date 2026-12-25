# unique.places

Учебный проект на Angular 22: каталог необычных мест со всего мира.

## Этап 1

- Верстка главной страницы по макету (1440 и 1920)
- Массив из 42 мест, вывод карточек через `@for`
- Условное отображение необязательных данных через `@if`

## Этап 2

- Переиспользуемый компонент `PlaceCard` с `input()` и `output()`
- Управление состоянием через `signal()` и `computed()`
- Фильтрация мест по категориям
- Избранное со счетчиком и сохранением в `localStorage`
- Модальное окно `PlaceDetails` с полной информацией о месте
- Собственные пайпы для категории, рейтинга и стоимости
- `TooltipDirective` для подсказок на кнопках избранного
- Необязательные бейджи и состояние пустого списка

## Этап 3

- Маршрутизация, lazy loading и Guards
- Авторизация через Signal Forms
- Access Token, Refresh Token и HTTP Interceptor
- Получение данных через API с разделением на Store и Repository
- Фильтрация по категориям через query parameters и RxJS
- Отдельная страница избранного
- Синхронизация избранного с Backend
- Состояния Loading, Error, Empty и Data
- Страница 404

## Структура

- `frontend` — Angular-приложение
- `backend` — REST API на Node.js с MongoDB

## Запуск

Необходимы Node.js 22.22+ или 24.15+ и запущенная MongoDB.

### Backend

При первом запуске:

```bash
cd backend
cp .env.example .env
npm install
npm run migrate
npm run dev
```

API: http://localhost:3000/api

### Frontend

В отдельном терминале из корня проекта:

```bash
cd frontend
npm install
npx ng serve
```

Приложение: http://localhost:4200

### Тестовый аккаунт

- Email: `student@unique.places`
- Пароль: `student123`