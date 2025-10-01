# Real Estate Platform (React + Django)

## Quick start (Docker)

1. Copy `.env.example` to `.env` and set `VITE_MAPBOX_TOKEN`.
2. Run:
   ```bash
   docker compose up --build
   ```
3. In a new terminal (inside backend container or locally with venv), run initial migrations and seed:
   ```bash
   docker compose exec backend python manage.py migrate
   docker compose exec backend python manage.py seed_demo
   ```
4. Open the app:
   - Frontend: http://localhost:5173
   - API: http://localhost:8000/api/properties/

## Local Dev (without Docker)

### Backend
```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements-dev.txt
export DJANGO_DEBUG=True
python manage.py migrate
python manage.py seed_demo
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Examples
- `GET /api/properties/` (supports filters like `price__gte`, `price__lte`, `bedrooms__gte`, `bathrooms__gte`, `property_type`, `city`, `state`, `zipcode`, `search`, `bbox=minLng,minLat,maxLng,maxLat`)
- `GET /api/properties/{id}/`
- `GET /api/properties/{id}/images/`

## Auth
- `POST /api/accounts/register/` → `{ "username": "...", "email": "...", "password": "..." }`
- `POST /api/accounts/token/` to get JWT (SimpleJWT).
- `GET /api/accounts/me/` with `Authorization: Bearer <token>`.

## Notes
- Uses SQLite by default if DATABASE_URL is not set. For Docker, Postgres is used.
- Seed command creates 25 demo properties with fake image bytes (you can upload real images via Django admin).
- Map uses Mapbox GL – set `VITE_MAPBOX_TOKEN` in `.env`.
