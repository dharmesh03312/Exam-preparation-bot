# Exam Preparation Bot

Django + React app for uploading PDFs, asking AI-powered questions, and generating summaries using Hugging Face models.

## Backend (Django)

### Setup

- Python 3.10+
- Create venv and install deps:

```
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

- Copy env and migrate:

```
copy .env.example .env
python manage.py migrate
```

- Run server:

```
python manage.py runserver 0.0.0.0:8000
```

## Frontend (React)

See `exam-bot-frontend/` for CRA app. Start with:

```
cd exam-bot-frontend
npm install
npm start
```

Ensure `http://localhost:3000` is allowed in CORS, backend runs on `http://localhost:8000`.



