# 🏥 GuardianEye — Hospital Admin Guide

> **"Full visibility and command over your hospital's operations — in real time."**

---

## 👤 Who Is This Guide For?

This guide is for **Hospital Administrators (CMO / Operations Managers)** using GuardianEye to monitor hospital operations, manage patient flow, and access AI-powered insights.

**Demo Account:**
| Field | Value |
|---|---|
| **Email** | `admin@guardianeye.health` |
| **Password** | `guardian123` |
| **Role** | `HOSPITAL_ADMIN` |

---

## 🌟 What Can You Do As a Hospital Admin?

| Feature | Description |
|---|---|
| 🏥 Operations Command Center | Full-screen dashboard for real-time patient flow |
| 📊 Analytics Suite | Recharts-powered metrics: volume, language, mobility |
| 🚨 Missed Follow-Ups & Recalls | AI-detected overdue patients with recall dispatch |
| 🤖 AI Predictive Insights | Elevator congestion, demand forecasting |
| 👁️ Live Patient Queue | Real-time waiting times and consultation states |
| 📋 Referral Triage Table | Manage inbound referrals from clinics |
| 📡 FHIR Data Inspector | View raw HL7 FHIR R4 resource bundles |
| 📋 Audit Trail Access | HIPAA-aligned event log access |

---

## 🏥 1. Operations Command Center

The central dashboard giving you a birds-eye view of the entire hospital.

### Dashboard Sections:

#### 📍 Live Patient Queue (`GET /api/operations/patients`)
- Shows all current patients with:
  - **Name** and Patient ID
  - **Department** and assigned doctor
  - **Wait Time** (in minutes)
  - **Consultation Status**: `WAITING` | `IN_PROGRESS` | `COMPLETED`
  - **Accessibility Badge**: Wheelchair, Elderly, Blind, Deaf indicators

#### 📋 Referral Triage Table (`GET /api/operations/referrals`)
- Displays inbound referrals from clinic partners:
  - **Patient name** and referring clinic
  - **Specialist** and urgency level
  - **Action buttons**: Accept / Schedule / Escalate

#### 🚨 Missed Follow-Ups & Recalls (`GET /api/operations/missed-followups`)
- Lists patients who missed scheduled follow-up appointments.
- AI detects overdue recalls and enables:
  - **SMS Recall Dispatch** (multilingual: EN, TA, HI, TE)
  - **Voice Call Recall** trigger

---

## 📊 2. Analytics Suite (Recharts)

Access at: **Operations Dashboard → Analytics Tab**

### Available Charts:

| Chart | Endpoint | Description |
|---|---|---|
| **Patient Volume Curve** | `GET /api/analytics` | Hourly patient inflow over the day |
| **Department Load Distribution** | `GET /api/analytics` | Which departments are busiest |
| **Language Demand Breakdown** | `GET /api/analytics` | % queries per language (EN/TA/HI/TE) |
| **Mobility & Accessibility Stats** | `GET /api/analytics` | Wheelchair, Elderly, Blind user counts |

### Exporting Data:
- All charts support **CSV export** from the Analytics tab toolbar.
- Historical data can be queried by selecting the date range picker.

---

## 🤖 3. AI Predictive Insights Widget

Powered by the LangGraph Multi-Agent pipeline.

### Insights Provided:
- **🛗 Elevator Congestion Forecast**: Predicts which elevator bank will be congested in the next 30 minutes based on patient flow patterns.
- **📈 Department Surge Warnings**: Alerts when Cardiology, Emergency, or Radiology is approaching capacity.
- **🌐 Multilingual Demand Spikes**: Notifies when Tamil or Hindi patient volume spikes unexpectedly.

### How to Read Insight Cards:
Each insight card shows:
- **Risk Level**: `LOW` | `MEDIUM` | `HIGH` | `CRITICAL`
- **Affected Area**: Department or elevator bank
- **Recommended Action**: Suggested operational response

---

## 📡 4. FHIR Resource Inspector

Access raw HL7 FHIR R4 data for compliance and integration purposes.

### Supported FHIR Resources:

| Resource | Endpoint |
|---|---|
| Patient Profile | `GET /api/fhir/patient/:id` |
| Appointment | `GET /api/fhir/appointment/:id` |
| Encounter | `GET /api/fhir/encounter/:id` |
| Practitioner | `GET /api/fhir/practitioner/:id` |
| Observation (Vitals) | `GET /api/fhir/observation/:id` |
| ServiceRequest (Referral) | `GET /api/fhir/servicerequest/:id` |
| Full FHIR Bundle | `GET /api/fhir/bundle` |

### Using the FHIR Inspector UI:
1. Go to the **FHIR Data** tab.
2. Select a resource type from the dropdown.
3. Enter the patient or resource ID.
4. View the **formatted visual** and **raw JSON** representations.

---

## 🔐 5. Role-Based Access Control

As a `HOSPITAL_ADMIN`, you have the **highest permission level** in the system.

### Permission Matrix:

| Feature | PATIENT | CLINIC_STAFF | HOSPITAL_ADMIN |
|---|---|---|---|
| AI Chat & Navigation | ✅ | ✅ | ✅ |
| Medical Simplifier | ✅ | ✅ | ✅ |
| Care Journey | ✅ | ✅ | ✅ |
| Document Vault | ✅ Own only | ✅ | ✅ All |
| Patient Queue | ❌ | ✅ Read | ✅ Full Control |
| Referral Triage | ❌ | ✅ | ✅ |
| Analytics Dashboard | ❌ | ❌ | ✅ |
| AI Insights Widget | ❌ | ❌ | ✅ |
| FHIR Bundle Inspector | ❌ | ✅ Read | ✅ Full |
| Audit Log Access | ❌ | ❌ | ✅ |
| Missed Follow-Ups | ❌ | ✅ View | ✅ Dispatch |

---

## 📋 6. Audit Trail

All actions within GuardianEye are logged for HIPAA compliance.

### What Is Logged:
- User login/logout events
- Patient data access events (who accessed which record and when)
- FHIR resource fetch events
- Referral actions (accept, escalate)
- Recall dispatch events (SMS, voice)

### Audit Log Format:
```json
{
  "timestamp": "2026-08-21T09:15:00Z",
  "userId": "u-admin-01",
  "role": "HOSPITAL_ADMIN",
  "action": "FHIR_BUNDLE_FETCH",
  "resource": "Patient/u-patient-01",
  "ip": "192.168.1.1"
}
```

---

## ⚙️ 7. Key API Endpoints (Admin)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/operations/patients` | Live patient queue |
| `GET` | `/api/operations/referrals` | Inbound referral list |
| `GET` | `/api/operations/missed-followups` | Overdue follow-ups |
| `POST` | `/api/operations/recall` | Dispatch recall SMS/voice |
| `GET` | `/api/analytics` | Operational analytics data |
| `GET` | `/api/fhir/bundle` | Full FHIR R4 resource bundle |
| `GET` | `/api/fhir/patient/:id` | Individual FHIR Patient resource |

---

## 🚨 Emergency Protocols

In case of critical alerts:
1. The **AI Insights Widget** will surface `CRITICAL` risk cards at the top.
2. Click **"Take Action"** to open the operations runbook.
3. Use the **Patient Queue** to re-assign waiting patients.
4. Dispatch recall/redirect SMS from the **Missed Follow-Ups** section.

---

## ❓ Frequently Asked Questions

**Q: Can I export the patient queue as a report?**
> Yes. Use the **Export CSV** button in the Analytics tab.

**Q: How does the AI predict elevator congestion?**
> The LangGraph pipeline analyzes historical patient flow and current department loads to forecast high-traffic periods.

**Q: Can I add new departments to the hospital map?**
> Department configuration is managed in the backend knowledge base (`knowledgeBase.json`). Contact your system administrator.

**Q: Can I revoke a patient's access?**
> Yes. Use the User Management panel (if configured) or contact the system administrator.

---

*GuardianEye — Full Hospital Visibility, Zero Blind Spots.*
