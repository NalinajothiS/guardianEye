# 📚 GuardianEye — Documentation

This folder contains role-based documentation for the **GuardianEye Healthcare Operations & Patient Navigation Platform**.

---

## 📖 Guides by Role

| Role | File | Description |
|---|---|---|
| 🩺 **Patient** | [PATIENT_GUIDE.md](./PATIENT_GUIDE.md) | Voice navigation, AI chat, care journey, medical simplifier, accessibility modes |
| 🏥 **Hospital Admin (CMO)** | [HOSPITAL_ADMIN_GUIDE.md](./HOSPITAL_ADMIN_GUIDE.md) | Operations command center, analytics, AI insights, FHIR inspector, audit trail |
| 🏨 **Clinic Staff** | [CLINIC_STAFF_GUIDE.md](./CLINIC_STAFF_GUIDE.md) | Referral triage, patient queue access, follow-up management |
| 🛠️ **Developer / Contributor** | [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md) | Architecture, setup, API reference, agents, FHIR, Redux store, security |

---

## 🔑 Demo Accounts

| Role | Email | Password |
|---|---|---|
| Patient | `patient@guardianeye.health` | `guardian123` |
| Hospital Admin | `admin@guardianeye.health` | `guardian123` |
| Clinic Staff | `clinic@guardianeye.health` | `guardian123` |

---

## 🚀 Quick Start

```bash
npm run install:all
npm run dev
```

- 🌐 Frontend: `http://localhost:5173`
- 🏥 Backend API: `http://localhost:5000/api`

For full setup instructions, see the [Developer Guide](./DEVELOPER_GUIDE.md) or the root [README](../README.md).
