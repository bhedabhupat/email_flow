# AI-Powered Mass Email Dispatcher 🚀

An enterprise-grade, Full-Stack Newsletter and Marketing Email dispatcher. 

Built with an aggressive architectural focus on speed and intelligence, this platform features massive concurrency via a **Celery Fan-Out** background topology, a dynamic **Delivery Ledger** for tracking individual SMTP bounces, and a native **Langchain AI Generator (Llama-3)** explicitly integrated into the campaign drafting experience.

---

## ✨ Features
- **High-Capacity Mass Mailing**: Break past UI-blocking HTTP requests. Your campaigns instantly fragment into 10,000 independent worker queues inside Redis, allowing Celery to dispatch millions of heavily authenticated mass-emails simultaneously without bottlenecking your app.
- **Granular SMTP Tracking**: The Delivery Ledger provides unparalleled insights. If a singular email bounces or fails authentication, it is individually flagged in a scrolling red error UI so you can track precisely *who* successfully received the marketing email and who failed.
- **Subscriber Intelligence (Opt-out)**: Recipient modeling allows users to easily Opt-Out. The dynamic frontend Send List automatically filters, grays out, and blocks checked selections of opted-out users while calculating mass targets.
- **Inline AI Campaign Generator**: Powered by **Groq + Llama-3**, tell the AI what you want to sell. It streams in a catchy subject line, injects `{{name}}` templating variables automatically, and structures beautiful HTML strings into your interactive TipTap Rich Text Editor. Every `{{name}}` is completely intercepted and individually hardcoded by Celery during dispatch!

## 🛠️ Technology Stack
- **Frontend**: Next.js 14, React, Tailwind UI, TipTap Rich Text
- **Backend**: Django 5, DRF (REST Framework)
- **Queues**: Celery 5, Redis
- **AI Agent**: Langchain, Groq
- **Database**: SQLite3 (Dev)

---

## 🏎️ Quick Start Execution Guide

### Prerequisites
To run this MVP on your local machine, you must have the following already running:
1. **Python 3.12+**
2. **Node.js v18+**
3. **Redis Server** (Listen port 6379, standard. On Mac: `brew services start redis`)

You will also need to generate a **Groq API Key** and a **Google App Password** (for the SMTP relay engine).

### 1. Boot up the Backend Server
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Start the Django App
python manage.py runserver
```
*(Optionally apply migrations and create a superuser using `python manage.py migrate` and `python manage.py createsuperuser` before starting).*

### 2. Boot up the Celery Dispatcher Worker
In a completely **separate terminal tab**, boot up the Minion worker so it can listen to Redis for SMTP events:
```bash
cd backend
source venv/bin/activate
celery -A email_system worker --loglevel=info
```

### 3. Boot up the Frontend UI
In a final **separate terminal tab**, boot up the Next.js visual application:
```bash
cd frontend
npm install
npm run dev
```

Navigate your browser to `http://localhost:3000` to begin interacting with the AI Dispatcher! 

---

### `.env` Structure
Ensure your `backend/.env` file mimics the following structure to successfully operate all pipelines:
```ini
DEBUG=True
SECRET_KEY=your_django_key_here

CELERY_BROKER_URL=redis://localhost:6379/0

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=youremail@gmail.com
EMAIL_HOST_PASSWORD=your_16_char_google_app_password

GROQ_API_KEY=your_groq_llama3_key
```
