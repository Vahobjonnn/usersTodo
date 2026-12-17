# WEARLY

Учебная панель управления одеждой. В каталоге 20 моделей из 8 категорий. Стоимость указана в сомони (TJS). Остаток модели складывается из остатков её вариантов. Скрытый товар тоже учитывается на складе.

## Запуск

Используйте Node.js 22.9+ и npm. После клонирования выполните из корня проекта в PowerShell следующие команды.

```powershell
npm ci
npm --prefix backend ci
Copy-Item -LiteralPath backend/.env.example -Destination backend/.env
```

Запустите API в первом терминале.

```powershell
npm --prefix backend run dev
```

Во втором терминале запустите интерфейс.

```powershell
npm run dev
```

Откройте [Обзор](http://localhost:3001), [Товары](http://localhost:3001/products) или [Категории](http://localhost:3001/categories). Express слушает порт 3000. Серверные функции в `app/actions.js` обращаются к Next.js на порту 3001, а правило `/api/:path*` в `next.config.mjs` передаёт запросы Express.

Проект рассчитан на локальную работу без авторизации. Данные хранятся в массивах. Перезапуск Express, в том числе при изменении исходников в режиме наблюдения, восстанавливает исходный каталог. Изображения лежат в `public/images`. В форме можно указать URL фотографии или локальный путь вида `/images/1.webp`.

## API

Для обоих ресурсов есть запросы GET (список), GET /:id, POST, PATCH /:id и DELETE /:id.

- [Категории](http://localhost:3000/api/categories) поддерживают поиск по `q`. Удалить можно только пустую категорию.
- [Товары](http://localhost:3000/api/products) поддерживают `q`, `categoryId`, `size`, `color`, `gender`, `status`, `limit` и `stock` (available или empty). При поиске [чёрных футболок размера S](http://localhost:3000/api/products?categoryId=1&size=S&color=Black) цвет и размер должны совпасть у одного варианта.
- POST и PATCH принимают JSON с заголовком `Content-Type: application/json`. PATCH меняет только переданные поля. Для изменения вариантов передайте новый массив `variants` целиком.
- Сочетание размера и цвета уникально в пределах одной модели. Количество — целое число от нуля. Категория должна существовать.

## Проверка

Импортируйте `backend/WEARLY.postman_collection.json` в Postman и запустите обе папки по порядку. POST сохраняет временный ID для последующих запросов. Переменная `baseUrl` по умолчанию указывает на Express. Чтобы проверить проксирование Next.js, смените значение на `http://localhost:3001`.

Для проверки кода и production-сборки выполните `npm run lint` и `npm run build`. Для запуска собранного интерфейса используйте `npm start` вместо `npm run dev`, оставив API включённым.
