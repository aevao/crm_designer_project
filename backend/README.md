# DesignStudio CRM — API

FastAPI + PostgreSQL (async SQLAlchemy + asyncpg).

## Быстрая проверка: бэкенд запущен или нет

В браузере или в терминале:

```bash
curl -s http://127.0.0.1:8000/health
```

Ожидается ответ: `{"status":"ok"}`. Если соединение отклоняется — сервер **не запущен** (в логах Vite это `ECONNREFUSED 127.0.0.1:8000`).

**Важно:** `/health` не проверяет базу. Логин и регистрация ходят в PostgreSQL — при ошибке подключения или миграций браузер покажет **500**, хотя `/health` уже «ok».

Документация API: http://127.0.0.1:8000/docs

### Логин / регистрация возвращают 500

1. **`DATABASE_URL`** — пользователь в URL должен существовать в Postgres (см. выше про macOS и роль `postgres`).
2. Выполните **`alembic upgrade head`** и при необходимости **`PYTHONPATH=. python -m app.scripts.seed_demo`**.
3. После обновления зависимостей выполните **`pip install -r requirements.txt`** и **перезапустите uvicorn** (настройки и код подхватываются при новом процессе).
4. В терминале, где запущен uvicorn, смотрите traceback — там будет точная причина (БД, отсутствие таблиц и т.д.).

## Требования

- Python 3.9+ (рекомендуется 3.11+)
- PostgreSQL с созданной базой данных

Создать базу (пример):

```bash
createdb crm_designstudio
```

## Установка

Из каталога `backend/`:

```bash
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

Скопируйте переменные окружения:

```bash
cp .env.example .env
```

Отредактируйте `.env`. Важно поле **`DATABASE_URL`**:

- Формат: `postgresql://ПОЛЬЗОВАТЕЛЬ:ПАРОЛЬ@localhost:5432/ИМЯ_БД`
- На macOS после Homebrew часто **нет** роли `postgres`; используйте вашего системного пользователя, например:
  - `postgresql://$(whoami)@localhost:5432/crm_designstudio` (без пароля, если так настроен peer/trust)
  - или учётную запись, которую вы создали вручную в Postgres

Если видите ошибку `role "postgres" does not exist` — замените пользователя в URL на существующего в вашем кластере PostgreSQL.

## Миграции и демо-данные

С активированным `.venv` и корректным `.env`:

```bash
alembic upgrade head
PYTHONPATH=. python -m app.scripts.seed_demo
```

После сида можно войти как **client@studio.app** или **master@studio.app**, пароль **`demo123`**.

## Запуск сервера

```bash
source .venv/bin/activate
cd /path/to/crm_designStudio/backend
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

API: http://127.0.0.1:8000  
Префикс маршрутов: `/api/v1` (например, `POST /api/v1/auth/login`).

## Фронтенд (Vite)

В корне репозитория `npm run dev` проксирует запросы с `/api` на `http://127.0.0.1:8000`. Пока uvicorn **не запущен**, в консоли Vite будут ошибки прокси (`ECONNREFUSED`).

## Переменные окружения (кратко)

| Переменная | Назначение |
|------------|------------|
| `DATABASE_URL` | Подключение к PostgreSQL (`postgresql://...`) |
| `SECRET_KEY` | Секрет для JWT (в продакшене — длинная случайная строка) |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Время жизни токена (по умолчанию неделя) |
| `CORS_ORIGINS` | Разрешённые origin для браузера, через запятую |

См. также `.env.example`.
