# Eldoria — Agent Security & Workflow Guide

> **READ THIS BEFORE TOUCHING ANY FILE.**
> This document is mandatory reading for any AI agent (Gemini, Claude, GPT, or otherwise)
> that is asked to contribute to this codebase.

---

## 1. Project Overview

Eldoria is a gamified E-Learning Management System with:
- **Frontend:** React 18 + Vite + Tailwind CSS (in `eldoria-frontend/`)
- **Backend:** FastAPI + Mangum on AWS Lambda + DynamoDB + S3 (in `eldoria-backend/`)

---

## 2. CRITICAL SECURITY RULES — NEVER BREAK THESE

### 2.1 Credentials & Secrets
- **NEVER** hardcode AWS keys (`aws_access_key_id`, `aws_secret_access_key`) in any file.
- **NEVER** hardcode `JWT_SECRET` inline in production code. It lives in `.env` (local) or AWS Lambda env vars (deployed).
- **NEVER** commit any `.env` file. It is gitignored. Use `.env.example` as a template.
- **NEVER** log or print JWT tokens, passwords, or AWS credentials anywhere.
- boto3 credentials resolve via: **IAM Role (Lambda on AWS)** → `~/.aws/credentials` (local dev). This is correct. Do NOT change this.

### 2.2 External AWS Resources
- **ASK THE USER BEFORE** using, reusing, or referencing any AWS resource from OTHER projects (e.g. VaaniSeva).
- **ASK THE USER BEFORE** creating new IAM users, roles, or policies.
- **ASK THE USER BEFORE** running `scripts/deploy.py` or any script that touches live AWS infrastructure.
- The deploy script at `eldoria-backend/scripts/deploy.py` creates real AWS resources and incurs cost. Do not run it without explicit user approval.

### 2.3 GitHub & Version Control
- Internal planning docs (`ELDORIA_PRD.md`, `EXEC_PROMPT_*.md`) are gitignored — do NOT add them back.
- The `.env` file is gitignored — do NOT add it back or suggest committing it.
- Before any `git push`, run `git status` and `git diff --staged` to verify no secrets are staged.

---

## 3. Architecture Snapshot

### DynamoDB Single-Table Design
| Entity | PK | SK |
|---|---|---|
| User Profile | `USER#<uuid>` | `PROFILE` |
| Course Meta | `COURSE#<uuid>` | `META` |
| Lesson | `COURSE#<uuid>` | `LESSON#<uuid>` |
| Enrollment | `USER#<uuid>` | `ENROLL#<course_id>` |
| Lesson Progress | `USER#<uuid>` | `PROGRESS#<course_id>#<lesson_id>` |
| Homework Submission | `USER#<uuid>` | `SUBMIT#<lesson_id>` |

**GSI:** `xp-leaderboard-index` — PK: `leaderboard_pk="LEADERBOARD"`, SK: `xp` (Number, descending for top 10)

### S3 Folder Structure
```
eldoria-storage-<account>-<region>/
  videos/<course_id>/<lesson_id>/<file>     → Served via CloudFront
  pdfs/lessons/<course_id>/<lesson_id>/<f>  → Direct S3
  thumbnails/<course_id>/<file>             → Direct S3
  submissions/<lesson_id>/<file>            → Direct S3
  deployments/api.zip                       → Lambda deployment zip
```

### API Routes (FastAPI, Mangum on Lambda)
```
POST   /auth/register
POST   /auth/login
GET    /auth/me           (JWT required)
GET    /courses           (public)
GET    /courses/:id       (public)
POST   /courses           (teacher JWT)
POST   /courses/:id/lessons (teacher JWT)
DELETE /courses/:id       (teacher JWT, must own course)
POST   /progress/enroll   (student JWT)
POST   /progress/complete (student JWT, idempotent)
GET    /progress/:courseId (student JWT)
POST   /submissions       (student JWT)
GET    /submissions/:lessonId (student/teacher JWT, role-aware)
PATCH  /submissions/:lessonId/:studentId (teacher JWT)
GET    /leaderboard       (JWT required)
POST   /storage/presign   (JWT required)
GET    /health            (public)
```

---

## 4. XP & Gamification Logic

| Event | XP |
|---|---|
| Enroll in course | +10 |
| Watch lesson >80% | +50 |
| Submit homework | +30 |
| Excellent grade (teacher) | +20 bonus |
| 7-day streak | +100 bonus |

Guild titles are in `eldoria-backend/app/progress/xp.py → get_guild_title(xp)`.

---

## 5. JWT & Auth Rules
- Tokens are **memory-only** in the frontend (`authStore.js`) — never `localStorage`.
- Token payload: `{ sub: "USER#<uuid>", email, role, name, iat, exp }`
- Protected routes use `Depends(get_current_user)` in `dependencies.py`.
- Role guards: `require_teacher` and `require_student` are FastAPI dependencies.

---

## 6. S3 Upload Flow (Pre-signed URLs)
1. Frontend calls `POST /storage/presign` with `{ filename, file_type, folder }`
2. Backend returns `{ upload_url, file_url }` — `upload_url` is a signed S3 PUT URL
3. Frontend PUTs the raw binary directly to S3 using `upload_url`
4. Frontend saves `file_url` and submits it to the lesson/submission form
- **Lambda NEVER receives the file binary** (avoids 6MB payload limit & timeouts)

---

## 7. Deployment

### Backend (AWS Lambda)
```bash
cd eldoria-backend
python scripts/deploy.py    # ← ASK USER BEFORE RUNNING THIS
```
- Live API: `https://mva4k8pnt2.execute-api.ap-south-1.amazonaws.com`

### Frontend (Vercel)
- Point `VITE_API_BASE_URL` to the live API URL in Vercel Environment Variables.
- Do NOT commit `.env` — set env vars in Vercel dashboard instead.

### Local Dev
```bash
# Terminal 1 — Backend
cd eldoria-backend
uvicorn app.main:app --reload --port 8000

# Terminal 2 — Frontend
cd eldoria-frontend
npm run dev
```

---

## 8. Phase Readiness Stubs
- **Phase 2 (AI Avatar):** `AvatarPortal.jsx`, `avatarStore.js`, `POST /ai/guide` (returns 501)
- **Phase 3 (Study Rooms):** `StudyRoom.jsx` stub with WebRTC placeholder

Do NOT remove these stubs. They are hook points for future phases.

---

## 9. What You Are Allowed To Do Without Asking
- Read any file in this repo
- Edit frontend UI components, pages, stores
- Edit backend route logic, models, XP constants
- Fix bugs in existing code
- Add new API endpoints following the patterns in existing routers

## 10. What You MUST Ask The User Before Doing
- Running `scripts/deploy.py` or any AWS deployment
- Creating/modifying IAM roles, policies, or users
- Touching resources from OTHER projects (VaaniSeva, etc.)
- Changing the DynamoDB table schema or GSI definitions
- Pushing to GitHub (`git push`)
- Adding/removing environment variables from `.env`
