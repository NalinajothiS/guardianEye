# GuardianEye — Healthcare Operations & Patient Navigation Platform

> **"Guiding Every Patient Through Healthcare, Intelligently."**

---

## 🌟 Overview

**GuardianEye** is an enterprise-grade AI-powered Healthcare Operations & Patient Navigation Platform engineered to seamlessly guide patients through complex clinical facilities while reducing administrative and triage burden on hospitals and clinics.

The platform unites **LangGraph Multi-Agent Workflows**, **RAG Vector Knowledge Bases**, **HL7 FHIR R4 Standards**, **Multilingual Speech STT/TTS (English, Tamil, Hindi, Telugu)**, **Accessibility-Aware Indoor Navigation**, and **Real-Time Hospital Operations Analytics (Recharts)** into a single unified healthcare ecosystem.

---

## 🚀 Key Features

### 1. 🤖 AI Patient Navigation Agent (Multi-Agent LangGraph)
* Understands natural language patient queries across 4 languages.
* Grounded RAG retrieval over 16+ hospital departments, 24 specialist doctors, diagnostic suites, and floor plans.
* Calculates exact **Department, Floor, Room Number, Nearest Elevator, and Estimated Walking Time**.
* Generates turn-by-turn waypoints with landmark cues (e.g., *"Pass Central Pharmacy on Ground Floor → Take Elevator Bank A to Floor 2 → Turn Left to Room 214"*).

### 2. 🎙️ Multilingual Voice Assistant (Web Speech API)
* Native speech recognition (STT) and speech synthesis (TTS) supporting:
  * **English (`en-US` / `en-IN`)**
  * **Tamil (`ta-IN`) — தமிழ்**
  * **Hindi (`hi-IN`) — हिन्दी**
  * **Telugu (`te-IN`) — తెలుగు**
* Real-time audio waveform visualizer and bidirectional conversational feedback.

### 3. 📖 Medical Language Simplifier
* Translates complex clinical diagnoses and doctor jargon into clear, compassionate, patient-friendly explanations.
* **Strict Clinical Safety Guardrails**: Never diagnoses diseases; never prescribes treatments.
* Examples:
  * *"Hypertension with elevated systolic blood pressure"* ➔ *"Your blood pressure reading is higher than normal and should be monitored by your doctor."*
  * *"Follow-up with cardiology for arrhythmia evaluation"* ➔ *"Please visit a heart specialist to check an irregular heartbeat."*

### 4. 🗺️ Interactive 2.5D Hospital Floor Map
* Multi-floor interactive viewer (Ground Floor, Floor 1, Floor 2, Floor 3).
* Color-coded clinical departments, elevator banks, wheelchair ramps, diagnostic wings, and rest lounges.
* Real-time route line animations connecting origin to destination.

### 5. ♿ Accessibility-Aware Navigation
* **Wheelchair Users**: Avoids all stairs; strictly routes via elevators, automatic wide doors, and zero-step ramps.
* **Blind / Low Vision**: Voice-guided step cues, acoustic landmarks, and tactile floor guidance.
* **Deaf / Hard of Hearing**: Visual wayfinding, high-visibility beacons, and text haptics.
* **Elderly Users**: Large typography, high-contrast mode, minimal transit distance, and resting bench stops.

### 6. 🛤️ Care Journey Pathway Generator
* Generates structured visual timelines:
  $$\text{Registration} \longrightarrow \text{Specialist Consult} \longrightarrow \text{ECG / Imaging} \longrightarrow \text{Blood Lab} \longrightarrow \text{Follow-Up}$$
* Live milestone progress tracker with step time estimates and room navigation shortcuts.

### 7. 🛡️ HL7 FHIR R4 & SMART-on-FHIR
* Standard-compliant schemas and mock data for:
  * `Patient`
  * `Appointment`
  * `Encounter`
  * `Practitioner`
  * `Observation` (Vitals, Lab panels)
  * `ServiceRequest` (ReferralRequest)
* Built-in visual and raw JSON FHIR resource inspector.

### 8. 🏥 Hospital Operations & Triage Command Center
* **Live Patient Flow Queue**: Real-time waiting times, consultation states, and accessibility badges.
* **Referral Triage Table**: One-click clinic-to-hospital referral intake.
* **Missed Follow-Ups & Recalls**: AI-detected overdue patients with automated multilingual SMS/voice recall dispatch.
* **Predictive AI Insights**: Elevator congestion forecasting and multilingual demand analytics.
* **Recharts Analytics Suite**: Patient volume curves, department load, language distribution, and mobility statistics.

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
                 │  1. Intent Classifier Agent (EN / TA / HI / TE)  │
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
| **Security** | JWT Authentication, Role-Based Access (`PATIENT`, `HOSPITAL_ADMIN`, `CLINIC_STAFF`), HIPAA-aligned Audit Logging |
| **Voice** | Web Speech API Speech-to-Text (STT) & Text-to-Speech (TTS) |

---

## ⚡ Quick Start & Setup

### Prerequisites
* **Node.js**: v18.0+ or v20.0+ (Tested on v24)
* **npm**: v9.0+

### Installation & Run

1. Clone the repository and install all dependencies:
```bash
npm run install:all
```

2. Start both the Express Backend and React Frontend concurrently:
```bash
npm run dev
```

* 🌐 **Frontend Application**: `http://localhost:5173`
* 🏥 **Backend API**: `http://localhost:5000/api`
* 🛡️ **FHIR Resource Bundle**: `http://localhost:5000/api/fhir/bundle`
* 💓 **Health Check**: `http://localhost:5000/api/health`

---

## 🔑 Demo Accounts

| Role | Email | Password | Features |
|---|---|---|---|
| **Patient (Harini)** | `patient@guardianeye.health` | `guardian123` | Voice Navigation, Medical Simplifier, Care Journey, Document Vault |
| **Hospital Admin (CMO)** | `admin@guardianeye.health` | `guardian123` | Operations Command Center, Live Queues, AI Insights, Analytics |
| **Clinic Staff** | `clinic@guardianeye.health` | `guardian123` | Inbound Referral Triage, Specialist Fast-Track |

*(You can also seamlessly switch roles in the top navbar dropdown during demo!)*

---

## 📡 Key API Endpoints

* `POST /api/chat` — Process natural language patient queries through LangGraph multi-agent flow.
* `POST /api/voice` — Process multilingual speech transcriptions & return spoken audio text.
* `POST /api/simplify` — Plain-language clinical terminology simplifier.
* `POST /api/care-journey` — Generate structured sequential care pathway.
* `GET /api/navigation` — Retrieve hospital floor plans, room coordinates, and accessibility ramps.
* `POST /api/navigation/route` — Compute accessible turn-by-turn route.
* `GET /api/analytics` — Real-time operational metrics for Recharts.
* `GET /api/operations/patients` — Live patient queue status.
* `GET /api/operations/referrals` — Clinic referral queue.
* `GET /api/fhir/patient/:id` — FHIR R4 Patient resource.
* `GET /api/fhir/bundle` — Full SMART-on-FHIR R4 resource bundle.

---

## 📄 License
MIT License. Developed for intelligent healthcare operations and accessible patient navigation.
