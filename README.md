# Product Catalog (Laravel + Vue + Inertia)

Тестовое приложение каталога товаров с публичной частью и административной панелью.

## Технологии

- Laravel 13 (REST API)
- Sanctum (token auth)
- Vue 3 + Inertia.js (Composition API)
- PostgreSQL
- Docker / docker compose

## Запуск

```bash
docker compose up -d --build
docker compose exec app composer install
docker compose exec app npm install
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate:fresh --seed
docker compose exec app npm run build
```

## Логин администратора

- Email: `admin@example.com`
- Password: `password`

## Основные URL

- Публичный каталог: `GET /`
- Карточка товара: `GET /product/{id}`
- Логин: `GET /login`
- Админ список товаров: `GET /admin/products`

## API

- `GET /api/products` — список товаров (пагинация + category)
- `GET /api/products/{id}` — карточка товара
- `POST /api/products` — создать (auth:sanctum)
- `PUT|PATCH /api/products/{id}` — обновить (auth:sanctum)
- `DELETE /api/products/{id}` — удалить (auth:sanctum)
- `GET /api/categories` — список категорий
- `POST /api/login` — получить токен

## Тесты

```bash
docker compose exec app php artisan test
```
