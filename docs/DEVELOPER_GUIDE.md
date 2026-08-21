# 🛠️ GuardianEye — Developer & Contributor Guide

> **"Build, extend, and maintain the GuardianEye healthcare platform."**

---

## 👤 Who Is This Guide For?

This guide is for **developers, engineers, and contributors** building on or maintaining the GuardianEye platform. It covers the full technical architecture, local setup, API reference, and extension patterns.

---

## 🏗️ System Architecture

```
                         [ Patient / User ]
                                  │
              ┌───────────────────┴───────────────────┐
              ▼                                       ▼
   [ Web Speech STT / Audio ]              [ Multilingual UI / Chat ]
              │                                       │
              └───────────────────┬───────────────────┘
                                  │
                     POST /api/chat  |  POST /api/voice
                                  ▼
       ┌───────────────────────────────────────────────────┐
       │          LangGraph Multi-Agent Pipeline           │
       │                                                   │
       │  1. Intent Classifier Agent (EN/TA/HI/TE)         │
       │  2. Route Decision Agent (Accessibility Modes)    │
       │  3. RAG Retrieval Agent (Vector Knowledge Base)   │
       │  4. Medical Simplification Agent (Safety Rails)   │
       │  5. Navigation Agent (Waypoints & Walk Times)     │
       │  6. Response Generator Agent                      │
       │  7. Audit Logger Agent (HIPAA / Security Log)     │
       └─────────────────────────┬─────────────────────────┘
                                  │
              ┌───────────────────┴───────────────────┐
              ▼                                       ▼
  [ Vector Knowledge Store ]               [ Relational Data & FHIR R4 ]
  - 16 Departments                         - Patient Profiles
  - 24 Doctor Rosters                      - Appointments & Journeys
  - Floor Plans & Ramps                    - ServiceRequests & Audits
  - Multilingual FAQs                      - FHIR R4 Bundle Endpoints
```

---

## 💻 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite, Redux Toolkit, Tailwind CSS, Lucide Icons, Recharts |
| **Backend** | Node.js, Express.js (ES Modules), Helmet, CORS, Morgan |
| **AI & RAG** | LangGraph Multi-Agent State Workflow, Cosine-Similarity Vector Knowledge Engine |
| **Healthcare** | HL7 FHIR R4 Models (`Patient`, `Appointment`, `Observation`, `ServiceRequest`) |
| **Database** | Prisma ORM, MySQL / Embedded SQLite Zero-Config Local Store |
| **Security** | JWT Authentication, Role-Based Access Control, HIPAA Audit Logging |
| **Voice** | Web Speech API (STT & TTS) |

---

## 📁 Project Structure

```
GuardianEye/
├── backend/
│   ├── server.js                    # Express app entry point
│   ├── prisma/                      # Prisma schema & migrations
│   └── src/
│       ├── agents/                  # LangGraph multi-agent definitions
│       ├── config/                  # Environment & app config
│       ├── controllers/             # Route handler controllers
│       │   ├── authController.js
│       │   ├── chatController.js
│       │   ├── fhirController.js
│       │   ├── journeyController.js
│       │   ├── navigationController.js
│       │   ├── operationsController.js
│       │   └── simplifyController.js
│       ├── database/                # In-memory store & DB client
│       ├── fhir/                    # FHIR R4 resource schemas
│       ├── middleware/
│       │   ├── authMiddleware.js    # JWT auth & role guard
│       │   ├── auditLogger.js       # HIPAA audit event logger
│       │   └── errorHandler.js      # Global error handler
│       ├── rag/
│       │   ├── knowledgeBase.json   # Hospital knowledge (depts, doctors, floors)
│       │   └── vectorStore.js       # Cosine similarity RAG engine
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── chatRoutes.js
│       │   ├── fhirRoutes.js
│       │   ├── journeyRoutes.js
│       │   ├── navigationRoutes.js
│       │   ├── operationsRoutes.js
│       │   └── simplifyRoutes.js
│       └── services/
│           ├── pathwayService.js    # Care journey generation logic
│           └── voiceService.js      # TTS/STT service wrapper
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx                  # Root app with routing
│       ├── main.jsx                 # React entry point
│       ├── index.css                # Global styles
│       ├── components/
│       │   ├── hospital/            # Hospital admin UI components
│       │   │   ├── AIInsightsWidget.jsx
│       │   │   ├── AnalyticsCharts.jsx
│       │   │   ├── MissedFollowUpsAlerts.jsx
│       │   │   ├── OperationsDashboard.jsx
│       │   │   ├── RealTimePatientQueue.jsx
│       │   │   └── ReferralTriageTable.jsx
│       │   ├── patient/             # Patient-facing UI components
│       │   │   ├── AIAssistantChat.jsx
│       │   │   ├── CareJourneyTimeline.jsx
│       │   │   ├── DocumentVault.jsx
│       │   │   ├── InteractiveHospitalMap.jsx
│       │   │   ├── MedicalSimplifierView.jsx
│       │   │   └── VoiceAssistantModal.jsx
│       │   ├── fhir/                # FHIR inspector components
│       │   ├── layout/              # Shared layout components
│       │   └── ui/                  # Generic reusable UI components
│       ├── services/                # Frontend API service layer
│       ├── store/                   # Redux Toolkit slices
│       │   ├── authSlice.js
│       │   ├── chatSlice.js
│       │   ├── accessibilitySlice.js
│       │   ├── navigationSlice.js
│       │   ├── operationsSlice.js
│       │   └── index.js
│       └── lib/                     # Utility functions
├── docs/                            # Role-based documentation
│   ├── PATIENT_GUIDE.md
│   ├── HOSPITAL_ADMIN_GUIDE.md
│   ├── CLINIC_STAFF_GUIDE.md
│   └── DEVELOPER_GUIDE.md
├── .env.example                     # Environment variable template
├── package.json                     # Root monorepo package config
└── README.md                        # Project overview
```

---

## ⚡ Local Development Setup

### Prerequisites
- **Node.js**: v18.0+ or v20.0+ (Tested on v24)
- **npm**: v9.0+

### 1. Clone and Install
```bash
git clone https://github.com/your-org/GuardianEye.git
cd GuardianEye
npm run install:all
```

### 2. Configure Environment
Copy `.env.example` to `.env` and set your values:
```bash
cp .env.example .env
```

Key environment variables:
```env
# Backend
NODE_ENV=development
PORT=5000
JWT_SECRET=your_jwt_secret_here
DATABASE_URL="file:./dev.db"        # SQLite for local dev

# AI / LLM (optional for local mock mode)
GEMINI_API_KEY=your_gemini_api_key
OPENAI_API_KEY=your_openai_api_key

# Frontend
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Development Servers
```bash
npm run dev
```
This starts:
- 🌐 **Frontend**: `http://localhost:5173`
- 🏥 **Backend API**: `http://localhost:5000/api`

---

## 🔑 Authentication & Authorization

### JWT Flow
1. `POST /api/auth/login` with `{ email, password }`
2. Server returns `{ token, user: { id, name, role } }`
3. Client stores token in Redux state and sends it as `Authorization: Bearer <token>`

### Role Enum
```javascript
// Defined in authMiddleware.js
const ROLES = {
  PATIENT: 'PATIENT',
  HOSPITAL_ADMIN: 'HOSPITAL_ADMIN',
  CLINIC_STAFF: 'CLINIC_STAFF'
};
```

### Protecting Routes (Backend)
```javascript
import { authenticateToken, requireRole } from '../middleware/authMiddleware.js';

// Public route
router.get('/navigation', getNavigation);

// Authenticated only
router.post('/chat', authenticateToken, handleChat);

// Role-restricted
router.get('/operations/patients', authenticateToken, requireRole(['HOSPITAL_ADMIN', 'CLINIC_STAFF']), getPatients);

// Admin only
router.get('/analytics', authenticateToken, requireRole(['HOSPITAL_ADMIN']), getAnalytics);
```

### Guest Fallback
If no token is provided, the middleware defaults to a guest patient (`PATIENT` role) for seamless demo access. Remove this for production:
```javascript
// backend/src/middleware/authMiddleware.js
// Lines 10-17: Remove or restrict for production
req.user = { id: 'u-patient-01', role: 'PATIENT' };
```

---

## 🤖 LangGraph Multi-Agent Pipeline

The core AI pipeline in `backend/src/agents/`.

### Agent Chain:
```
User Input
   → Intent Classifier Agent   (language detection, query category)
   → Route Decision Agent       (accessibility mode selection)
   → RAG Retrieval Agent        (vector search over knowledgeBase.json)
   → Medical Simplification Agent (safety-gated jargon simplifier)
   → Navigation Agent           (waypoint computation, walk time)
   → Response Generator Agent   (multilingual output formatting)
   → Audit Logger Agent         (HIPAA event logging)
```

### Adding a New Agent
1. Create `backend/src/agents/yourAgent.js`:
```javascript
export const yourAgent = async (state) => {
  // state contains: { query, language, user, ragContext, route }
  const result = await processYourLogic(state);
  return { ...state, yourField: result };
};
```
2. Import and add it to the agent pipeline in the main orchestrator file.

---

## 🧠 RAG Vector Knowledge Base

### Knowledge Base Structure (`backend/src/rag/knowledgeBase.json`)
```json
{
  "departments": [
    {
      "id": "dept-cardiology",
      "name": "Cardiology",
      "floor": 2,
      "room": "214",
      "elevator": "Bank A",
      "walkTimeFromEntrance": 8,
      "doctors": ["Dr. Arjun Kumar"],
      "keywords": ["heart", "cardiac", "ECG", "arrhythmia"]
    }
  ],
  "doctors": [...],
  "floorPlans": [...],
  "faqs": [...]
}
```

### Vector Store (`backend/src/rag/vectorStore.js`)
- Uses **cosine similarity** for semantic search.
- Documents are tokenized and indexed at startup.
- Query: `vectorStore.search(queryText, topK)` → returns ranked results.

### Adding New Knowledge
1. Open `backend/src/rag/knowledgeBase.json`.
2. Add a new department, doctor, or FAQ entry following the schema.
3. Restart the backend — the vector store re-indexes automatically.

---

## 🏥 FHIR R4 Implementation

### Supported Resources
Located in `backend/src/fhir/`:
- `Patient`
- `Appointment`
- `Encounter`
- `Practitioner`
- `Observation` (Vitals, Lab panels)
- `ServiceRequest` (ReferralRequest)

### Adding a New FHIR Resource
1. Create `backend/src/fhir/YourResource.js` with the R4 schema.
2. Add a controller in `backend/src/controllers/fhirController.js`.
3. Register the route in `backend/src/routes/fhirRoutes.js`.

---

## 🗄️ Database

### Development: In-Memory Store
`backend/src/database/inMemoryStore.js` provides a zero-config local data store for development and demos. No database setup required.

### Production: Prisma + MySQL
1. Set `DATABASE_URL` in `.env` to your MySQL connection string.
2. Run migrations:
```bash
cd backend
npx prisma migrate deploy
npx prisma generate
```

---

## 📡 Full API Reference

### Authentication
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/login` | None | Login and receive JWT |
| `POST` | `/api/auth/logout` | Token | Invalidate session |

### AI & Navigation
| Method | Endpoint | Auth | Role | Description |
|---|---|---|---|---|
| `POST` | `/api/chat` | Token | All | LangGraph multi-agent chat |
| `POST` | `/api/voice` | Token | All | Voice query processing |
| `POST` | `/api/simplify` | Token | All | Medical term simplifier |
| `POST` | `/api/care-journey` | Token | All | Generate care pathway |
| `GET` | `/api/navigation` | None | All | Hospital floor plans |
| `POST` | `/api/navigation/route` | Token | All | Compute accessible route |

### Operations (Admin/Staff)
| Method | Endpoint | Auth | Role | Description |
|---|---|---|---|---|
| `GET` | `/api/analytics` | Token | ADMIN | Analytics metrics |
| `GET` | `/api/operations/patients` | Token | ADMIN, STAFF | Patient queue |
| `GET` | `/api/operations/referrals` | Token | ADMIN, STAFF | Referral queue |
| `GET` | `/api/operations/missed-followups` | Token | ADMIN, STAFF | Overdue list |
| `POST` | `/api/operations/recall` | Token | ADMIN | Dispatch recall |

### FHIR
| Method | Endpoint | Auth | Role | Description |
|---|---|---|---|---|
| `GET` | `/api/fhir/bundle` | Token | ADMIN, STAFF | Full FHIR R4 bundle |
| `GET` | `/api/fhir/patient/:id` | Token | All | Patient resource |
| `GET` | `/api/fhir/appointment/:id` | Token | All | Appointment resource |
| `GET` | `/api/fhir/practitioner/:id` | Token | All | Practitioner resource |

---

## 🔧 Redux Store (Frontend)

| Slice | File | Manages |
|---|---|---|
| `auth` | `authSlice.js` | User session, JWT token, role |
| `chat` | `chatSlice.js` | Chat messages, loading state |
| `navigation` | `navigationSlice.js` | Floor maps, active route |
| `operations` | `operationsSlice.js` | Patient queue, referrals, analytics |
| `accessibility` | `accessibilitySlice.js` | Mobility mode, contrast, font size |

---

## 🧪 Running Tests

```bash
cd backend
node test-suite.js
```

The test suite covers:
- API health check endpoints
- Authentication flow
- Chat/navigation response validation
- FHIR resource integrity checks

---

## 🚀 Production Build

```bash
# Build frontend
cd frontend
npm run build

# Start production backend
cd backend
NODE_ENV=production node server.js
```

---

## 🔒 Security Checklist (Before Production)

- [ ] Remove guest fallback in `authMiddleware.js`
- [ ] Set a strong `JWT_SECRET` (≥32 character random string)
- [ ] Switch `DATABASE_URL` from SQLite to MySQL/PostgreSQL
- [ ] Enable HTTPS (use a reverse proxy like Nginx)
- [ ] Set `CORS` to your specific frontend domain only
- [ ] Enable rate limiting on `/api/auth/*` endpoints
- [ ] Review and tighten FHIR resource access permissions
- [ ] Enable production-level audit log persistence (database, not console)

---

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes following the code style.
4. Write or update tests in `backend/test-suite.js`.
5. Submit a Pull Request with a clear description of changes.

### Code Style
- **ES Modules** throughout (use `import`/`export`, not `require`)
- **Async/await** preferred over `.then()` chains
- Keep controllers thin — business logic belongs in services or agents
- All new API endpoints must have role guards via `requireRole()`

---

## 📄 License

MIT License. See [LICENSE](../LICENSE) for full details.

---

*GuardianEye — Built for developers who care about healthcare.*
