# Eldoria — Gamified E-Learning Academy

A full-stack gamified LMS where students earn XP, maintain streaks, and unlock guild titles.

**Frontend:** React 18 + Vite + Tailwind CSS  
**Backend:** FastAPI on AWS Lambda + DynamoDB + S3

## Quick Start (Local)

```bash
# Backend
cd eldoria-backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# Frontend
cd eldoria-frontend
npm install
cp .env.example .env   # fill in your values
npm run dev
```

## Environment Variables

See `.env.example` files in each subdirectory for required variables.  
**Never commit real `.env` files.**

## Architecture

See `AGENT_WORKFLOW.md` for full system architecture, security rules, and deployment guide.
