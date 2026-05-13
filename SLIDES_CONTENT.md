# 🎓 Eldoria LMS — College Project Presentation Slides
**Project:** Eldoria — Gamified E-Learning Management System  
**Stack:** FastAPI · AWS Lambda · DynamoDB · S3 · React (Vite) · Vercel

---

## SLIDE 1 — Functional Requirements

### 📋 Slide Content

**Title:** Functional Requirements — Eldoria LMS

| # | Requirement | Description |
|---|-------------|-------------|
| FR-01 | User Registration & Login | Students and Teachers can register with name, email, and password. JWT tokens issued on login for authenticated sessions. |
| FR-02 | Role-Based Access Control | Two roles: **Teacher (Guild Master)** and **Student (Apprentice)**. Each role has a distinct dashboard and permission set. |
| FR-03 | Course Management | Teachers can create, update, and delete courses with title, description, and thumbnail. Each course holds multiple ordered lessons. |
| FR-04 | Lesson Upload & Delivery | Teachers upload video lessons via S3 pre-signed URLs. Videos are served to students via CloudFront CDN for fast streaming. |
| FR-05 | Student Enrollment | Students can browse all available courses and enroll. Enrollment status tracked as Active or Completed. |
| FR-06 | Progress Tracking | System marks each lesson as complete once a student watches >80% of the video. XP is awarded per lesson completion. |
| FR-07 | Homework Submission | Students can upload PDF assignments per lesson. Teachers can view, grade, and provide written feedback. |
| FR-08 | XP & Gamification Engine | XP is awarded for completing lessons (+50), submitting homework (+30), receiving excellent grades (+20 bonus), and maintaining a 7-day streak (+100). |
| FR-09 | Daily Streak System | Consecutive daily activity increments the streak counter. Streak mascot icons change at 7 days (🐉) and 30 days (⭐). |
| FR-10 | Guild Leaderboard | A real-time ranked leaderboard displays top students by XP within each course. Powered by DynamoDB GSI. |
| FR-11 | File Storage (Pre-signed URLs) | All media (videos, PDFs, thumbnails) uploaded directly from browser to S3 without passing through the backend server. |
| FR-12 | AI Avatar Guide (Phase 2) | A 3D AI-powered guide endpoint (`/ai/guide`) is stubbed for future integration with Amazon Bedrock + Sarvam TTS. |

---

### 🎨 IMAGE GENERATION PROMPT — Slide 1 (Functional Requirements)

> Paste this into Gemini / ChatGPT image generation:

```
Create a professional 16:9 PowerPoint-style presentation slide for a college software engineering project. White background (#FFFFFF). Clean, corporate academic design — no dark themes, no fantasy elements, no textures.

Slide layout:
- Top: A solid navy blue (#1F3864) horizontal header bar spanning the full width of the slide. Inside it, left-aligned white bold text: "Functional Requirements" in a large sans-serif font (like Calibri or Open Sans). To the right of the title in the header bar, small subtitle text in light blue: "Eldoria — E-Learning Management System".
- Just below the header bar, a thin accent line in a lighter blue (#4472C4).

Main content area (white background):
A clean two-column table with 8 rows. Table header row in medium blue (#4472C4) with white bold text: "Requirement" | "Description". Alternating row background: white and very light blue-grey (#EEF3FB). All text in dark charcoal (#2C2C2C), small readable sans-serif font.

Table rows:
1. User Registration & Login | JWT-based authentication for Students and Teachers. Secure login with role detection.
2. Role-Based Access Control | Teacher role: create/manage courses. Student role: enroll, watch, submit.
3. Course Management | Teachers create, edit, and delete courses with title, description, and thumbnail.
4. Lesson Upload & Streaming | Videos uploaded via S3 pre-signed URLs; streamed to students via CloudFront CDN.
5. Student Enrollment | Students browse available courses and enroll. Status tracked: Active / Completed.
6. Progress Tracking | Lessons marked complete after >80% watch time. XP awarded automatically.
7. Homework Submission | Students upload PDF assignments per lesson. Teachers grade and give written feedback.
8. Leaderboard & Gamification | XP points, daily streaks, and ranked Guild Leaderboard powered by DynamoDB GSI.

Bottom footer bar: thin light grey line, then small text left-aligned: "Eldoria LMS  |  Functional Requirements  |  Phase 1" in grey. Right-aligned: slide number "01".

No icons, no illustrations, no clip art. Pure clean corporate PowerPoint aesthetic. 1920x1080 pixels, 16:9 ratio.
```

---
---

## SLIDE 2 — Non-Functional Requirements

### 📋 Slide Content

**Title:** Non-Functional Requirements — Eldoria LMS

| # | Category | Requirement | Detail |
|---|----------|-------------|--------|
| NFR-01 | Performance | Low-latency API responses | All API endpoints must respond within 500ms under normal load. CloudFront CDN ensures video delivery latency < 100ms globally. |
| NFR-02 | Scalability | Serverless-first architecture | AWS Lambda + API Gateway auto-scale to handle 0 to 10,000 concurrent users without manual intervention. |
| NFR-03 | Security | JWT Authentication | All protected endpoints validate JWT tokens. Tokens stored only in memory (Zustand) — never in localStorage to prevent XSS attacks. |
| NFR-04 | Security | No Credential Exposure | AWS credentials never stored in code or `.env`. Resolved via IAM Role on Lambda and `~/.aws/credentials` for local dev (boto3 chain). |
| NFR-05 | Reliability | High Availability | AWS Lambda SLA is 99.95% uptime. DynamoDB is multi-AZ replicated by default. Vercel frontend has 99.99% uptime SLA. |
| NFR-06 | Usability | Intuitive Role-Specific UI | Teacher dashboard and Student dashboard are visually distinct. New users can complete first action (enroll/create course) within 2 minutes. |
| NFR-07 | Maintainability | Modular Backend Architecture | Backend is split into domain modules (auth, courses, progress, submissions, leaderboard, storage). Each module can be updated independently. |
| NFR-08 | Extensibility | Phase-Ready Design | Avatar store (Phase 2) and Study Room route (Phase 3) are stubbed from Day 1. Adding new features requires zero refactoring of existing code. |
| NFR-09 | Storage | Direct-to-S3 Upload | Large files (videos up to 2GB) bypass the Lambda function and upload directly to S3, avoiding Lambda's 6MB payload limit. |
| NFR-10 | Compliance | Data Privacy | Passwords are hashed using bcrypt before storage. No plaintext credentials at rest anywhere in the system. |

---

### 🎨 IMAGE GENERATION PROMPT — Slide 2 (Non-Functional Requirements)

> Paste this into Gemini / ChatGPT image generation:

```
Create a professional 16:9 PowerPoint-style presentation slide for a college software engineering project. White background (#FFFFFF). Clean, corporate academic design — no dark themes, no illustrations.

Slide layout:
- Top: A solid dark green (#1E4D2B) horizontal header bar spanning the full width. Left-aligned white bold text: "Non-Functional Requirements" in large sans-serif font. Right side of header bar: smaller white subtitle text: "Eldoria — E-Learning Management System".
- A thin accent line in medium green (#538135) just below the header bar.

Main content area (white background):
A 2x4 grid of clean flat cards (2 columns, 4 rows = 8 cards total). Each card has:
- A light green-grey background (#F2F7F2) with a subtle thin grey border and slight rounded corners.
- A bold dark label at the top of the card (category name) in dark green (#1E4D2B).
- One or two lines of plain dark text (#2C2C2C) below it describing the requirement.

Card contents (left column, then right column per row):
Row 1: "Performance" — API response time under 500ms; CloudFront video latency < 100ms | "Scalability" — AWS Lambda auto-scales to 10,000+ concurrent users with zero configuration
Row 2: "Security (Auth)" — JWT tokens stored in memory only; never in localStorage to prevent XSS | "Security (IAM)" — No AWS credentials in code; IAM Role used on Lambda; boto3 credential chain
Row 3: "Reliability" — 99.95% Lambda uptime SLA; DynamoDB is multi-AZ replicated by default | "Usability" — Distinct dashboards per role; new users complete first task within 2 minutes
Row 4: "Maintainability" — Backend split into independent domain modules (auth, courses, progress, etc.) | "Extensibility" — Phase 2 (AI Avatar) and Phase 3 (WebRTC) stubs built in; zero refactoring needed

Bottom footer: thin light grey separator line. Small left-aligned footer text: "Eldoria LMS  |  Non-Functional Requirements  |  Phase 1". Right-aligned: slide number "02".

No icons, no clip art, no shadows. Pure clean corporate PowerPoint style. 1920x1080 pixels, 16:9 ratio.
```

---
---

## SLIDE 3 — Use Case Diagram

### 📋 Slide Content

**Title:** Use Case Diagram — Eldoria LMS

**Actors:**
- 👤 **Student (Apprentice)** — Primary user who learns
- 🧑‍🏫 **Teacher (Guild Master)** — Creates and manages content
- ☁️ **System (AWS)** — Handles file storage and CDN delivery

**Use Cases:**

| Actor | Use Case | Relationship |
|-------|----------|-------------|
| Student | Register / Login | — |
| Student | Browse Courses | — |
| Student | Enroll in Course | `<<include>>` Login |
| Student | Watch Lesson Video | `<<include>>` Enrollment |
| Student | Track Progress | `<<extend>>` Watch Lesson |
| Student | Submit Homework | `<<include>>` Enrollment |
| Student | View Leaderboard | `<<include>>` Login |
| Student | View XP & Streak | `<<extend>>` Complete Lesson |
| Teacher | Register / Login | — |
| Teacher | Create Course | `<<include>>` Login |
| Teacher | Upload Lesson (Video/PDF) | `<<include>>` Create Course |
| Teacher | Grade Submission | `<<include>>` Login |
| Teacher | View Student Progress | `<<include>>` Login |
| System | Generate Pre-signed URL | `<<extend>>` Upload Lesson |
| System | Serve Video via CloudFront | `<<extend>>` Watch Lesson |

---

### 🎨 IMAGE GENERATION PROMPT — Slide 3 (Use Case Diagram)

> Paste this into Gemini / ChatGPT image generation:

```
Create a professional 16:9 PowerPoint-style UML Use Case Diagram slide for a college software engineering project. White background (#FFFFFF). Clean academic style.

Slide layout:
- Top: A solid blue (#2E5FA3) full-width header bar. White bold left-aligned text: "Use Case Diagram". Smaller right-aligned white subtitle: "Eldoria — E-Learning Management System".
- Thin accent line in lighter blue (#4472C4) below the header.

Diagram area (white background, centered):
Draw a standard UML Use Case Diagram.

System boundary: A large rectangle with a thin blue border (#2E5FA3), labeled "Eldoria LMS" in small bold blue text at the top-center of the rectangle.

Actors (outside the rectangle, standard UML stick figures with labels below):
- LEFT side, top: Actor labeled "Teacher" (stick figure)
- LEFT side, bottom: Actor labeled "Student" (stick figure)
- RIGHT side: Actor labeled "AWS System" (stick figure, labeled)

Use case ovals (inside the rectangle, white fill, blue border #4472C4, dark text):
Arrange ovals in two vertical clusters — left cluster for shared/Teacher cases, right cluster for Student cases.

Left cluster (Teacher + shared):
- Register / Login
- Create Course
- Upload Lesson
- Grade Submission
- View Student Progress

Right cluster (Student):
- Browse Courses
- Enroll in Course
- Watch Lesson Video
- Submit Homework
- View XP & Streak
- View Leaderboard
- Track Progress

Relationship lines:
- Solid lines from actors to their use cases
- "Register / Login" connected to both Teacher and Student
- Dashed arrow from "Enroll in Course" to "Register / Login" labeled <<include>>
- Dashed arrow from "Upload Lesson" to a small oval "Generate Pre-signed URL" labeled <<extend>>
- Dashed arrow from "Watch Lesson Video" to a small oval "Serve via CloudFront" labeled <<extend>>
- AWS System actor connected to "Generate Pre-signed URL" and "Serve via CloudFront"

All lines in dark grey. <<include>> and <<extend>> labels in small italic dark text on dashed lines. Multiplicity not needed for use case diagrams.

Bottom footer: thin grey line. Left text: "Eldoria LMS  |  Use Case Diagram  |  Phase 1". Right: slide number "03".

No color fills on the diagram background. No decorations. Pure clean academic UML on white. 1920x1080 pixels, 16:9 ratio.
```

---
---

## SLIDE 4 — Class Diagram

### 📋 Slide Content

**Title:** Class Diagram — Eldoria LMS

**Classes & Attributes:**

```
┌─────────────────────────┐      ┌──────────────────────────┐
│         User             │      │         Course            │
├─────────────────────────┤      ├──────────────────────────┤
│ + userId: String (UUID)  │      │ + courseId: String        │
│ + name: String           │      │ + title: String           │
│ + email: String          │      │ + description: String     │
│ + passwordHash: String   │      │ + thumbnailUrl: String    │
│ + role: Enum[T,S]        │      │ + teacherId: String       │
│ + xp: Integer            │      │ + createdAt: DateTime     │
│ + streak: Integer        ├──────┤ + lessons: List[Lesson]   │
│ + lastActive: DateTime   │      ├──────────────────────────┤
├─────────────────────────┤      │ + addLesson()             │
│ + register()             │      │ + removeLesson()          │
│ + login()                │      │ + updateDetails()         │
│ + updateXP()             │      └──────────────────────────┘
│ + updateStreak()         │                  |
└─────────────────────────┘                  |
          |                         ┌─────────────────────┐
          |                         │       Lesson         │
          |                         ├─────────────────────┤
          |                         │ + lessonId: String   │
          |                         │ + courseId: String   │
     enrolls in                     │ + title: String      │
          |                         │ + videoUrl: String   │
          |                         │ + pdfUrl: String     │
          |                         │ + order: Integer     │
          ▼                         │ + durationSecs: Int  │
┌─────────────────────────┐         ├─────────────────────┤
│      Enrollment          │         │ + getVideoUrl()      │
├─────────────────────────┤         │ + getPdfUrl()        │
│ + userId: String         │         └─────────────────────┘
│ + courseId: String       │                  |
│ + enrolledAt: DateTime   │          has Progress
│ + status: Enum[A,C]      │                  |
├─────────────────────────┤         ┌─────────────────────┐
│ + enroll()               │         │      Progress        │
│ + complete()             │         ├─────────────────────┤
└─────────────────────────┘         │ + userId: String     │
                                    │ + lessonId: String   │
┌─────────────────────────┐         │ + courseId: String   │
│      Submission          │         │ + completed: Bool    │
├─────────────────────────┤         │ + xpGained: Integer  │
│ + submissionId: String   │         │ + completedAt: Date  │
│ + userId: String         │         ├─────────────────────┤
│ + lessonId: String       │         │ + markComplete()     │
│ + pdfUrl: String         │         │ + getXP()            │
│ + submittedAt: DateTime  │         └─────────────────────┘
│ + grade: String          │
│ + feedback: String       │    ┌──────────────────────────┐
├─────────────────────────┤    │     LeaderboardEntry      │
│ + submit()               │    ├──────────────────────────┤
│ + updateGrade()          │    │ + userId: String          │
└─────────────────────────┘    │ + name: String            │
                                │ + xp: Integer             │
                                │ + rank: Integer           │
                                │ + streakIcon: String      │
                                ├──────────────────────────┤
                                │ + getRank()               │
                                └──────────────────────────┘
```

**Key Relationships:**
- `User` **1 → \*** `Enrollment` (one user can enroll in many courses)
- `Course` **1 → \*** `Lesson` (one course has many lessons)
- `User` **1 → \*** `Progress` (one user tracks progress across many lessons)
- `User` **1 → \*** `Submission` (one user can submit many assignments)
- `User` **1 → 1** `LeaderboardEntry` (each user has a leaderboard presence)
- `Enrollment` **\* → 1** `Course` (many enrollments per course)

---

### 🎨 IMAGE GENERATION PROMPT — Slide 4 (Class Diagram)

> Paste this into Gemini / ChatGPT image generation:

```
Create a professional 16:9 PowerPoint-style UML Class Diagram slide for a college software engineering project. White background (#FFFFFF). Clean academic diagram style.

Slide layout:
- Top: A solid dark purple (#3B1F6B) full-width header bar. White bold left-aligned text: "Class Diagram". Smaller right-aligned white subtitle: "Eldoria — E-Learning Management System".
- Thin accent line in medium purple (#7030A0) below the header.

Diagram area (white background):
Draw a standard UML Class Diagram with 6 class boxes arranged neatly across the slide without overlapping. Each class box has 3 horizontal sections separated by lines:
1. Class Name section — background color #3B1F6B (dark purple), white bold centered text
2. Attributes section — white background, left-aligned dark text, each attribute on its own line prefixed with "+"
3. Methods section — white background, left-aligned dark text, each method on its own line prefixed with "+" and ending with "()"

All class boxes have a thin dark grey border. Use a clean monospace or sans-serif font for attributes/methods. Font size small but readable.

Class boxes:

Box 1 — "User" (place top-left area)
Attributes: +userId: String | +name: String | +email: String | +passwordHash: String | +role: Enum | +xp: Integer | +streak: Integer | +lastActive: DateTime
Methods: +register() | +login() | +updateXP() | +updateStreak()

Box 2 — "Course" (place top-center area)
Attributes: +courseId: String | +title: String | +description: String | +thumbnailUrl: String | +teacherId: String | +createdAt: DateTime
Methods: +addLesson() | +removeLesson() | +updateDetails()

Box 3 — "Lesson" (place top-right area)
Attributes: +lessonId: String | +courseId: String | +title: String | +videoUrl: String | +pdfUrl: String | +order: Integer | +durationSecs: Integer
Methods: +getVideoUrl() | +getPdfUrl()

Box 4 — "Progress" (place bottom-left area)
Attributes: +userId: String | +lessonId: String | +courseId: String | +completed: Boolean | +xpGained: Integer | +completedAt: DateTime
Methods: +markComplete() | +getXP()

Box 5 — "Submission" (place bottom-center area)
Attributes: +submissionId: String | +userId: String | +lessonId: String | +pdfUrl: String | +submittedAt: DateTime | +grade: String | +feedback: String
Methods: +submit() | +updateGrade()

Box 6 — "LeaderboardEntry" (place bottom-right area)
Attributes: +userId: String | +name: String | +xp: Integer | +rank: Integer | +streakIcon: String
Methods: +getRank()

Relationship lines (draw between boxes with standard UML notation):
- User to Course: association line labeled "enrolls" with "1" near User and "*" near Course
- Course to Lesson: composition line (filled diamond on Course end) labeled "has" with "1" and "*"
- User to Progress: association line labeled "tracks" with "1" and "*"
- User to Submission: association line labeled "submits" with "1" and "*"
- User to LeaderboardEntry: association line labeled "ranked as" with "1" and "1"

Lines are thin dark grey with arrowheads or diamond ends as appropriate. Multiplicity labels in small dark text at line ends. Relationship label text in small italic dark text at midpoint of line.

Bottom footer: thin grey line. Left text: "Eldoria LMS  |  Class Diagram  |  Phase 1". Right: slide number "04".

No shadows, no gradients, no decorations. Pure clean academic UML on white. 1920x1080 pixels, 16:9 ratio.
```

---

## 📌 Quick Reference — All 4 Prompts Summary

| Slide | Topic | Header Color | Style |
|-------|-------|--------------|-------|
| 1 | Functional Requirements | Navy Blue (#1F3864) | Table layout, white bg |
| 2 | Non-Functional Requirements | Dark Green (#1E4D2B) | 2×4 card grid, white bg |
| 3 | Use Case Diagram | Blue (#2E5FA3) | Standard UML, white bg |
| 4 | Class Diagram | Dark Purple (#3B1F6B) | Standard UML, white bg |

> **Tips for best results:**
> - **ChatGPT (GPT-4o image gen)** works well for all 4 slides
> - **Gemini Imagen 3** (via [AI Studio](https://aistudio.google.com)) tends to handle structured diagrams better
> - All prompts already include `1920x1080, 16:9 ratio` — no need to add it again
> - If the diagram looks messy, add: *"make sure no boxes overlap, leave generous whitespace between elements"*
> - For Slides 3 & 4 (diagrams), if the AI struggles, try breaking it into: first generate the boxes only, then add relationship lines in a follow-up prompt
