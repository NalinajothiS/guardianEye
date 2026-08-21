# 🏨 GuardianEye — Clinic Staff Guide

> **"Streamline referrals, triage faster, and connect patients to the right specialist."**

---

## 👤 Who Is This Guide For?

This guide is for **Clinic Staff** — front desk administrators, coordinators, and referral managers at partner clinics who use GuardianEye to manage inbound and outbound patient referrals.

**Demo Account:**
| Field | Value |
|---|---|
| **Email** | `clinic@guardianeye.health` |
| **Password** | `guardian123` |
| **Role** | `CLINIC_STAFF` |

---

## 🌟 What Can You Do As Clinic Staff?

| Feature | Description |
|---|---|
| 📋 Referral Triage Management | Process inbound referrals from partner hospitals |
| 👥 Patient Queue (Read-Only) | Monitor patient waiting status |
| 🤖 AI Assistant | Access navigation and FAQs via the chat interface |
| 📖 Medical Simplifier | Help explain medical terms to patients at the front desk |
| 🛤️ Care Journey View | View patient care pathways |
| 📡 FHIR Resource Read Access | Read patient FHIR records for referral coordination |
| 🚨 Missed Follow-Ups (View) | View overdue patients for proactive outreach |

---

## 📋 1. Referral Triage Table

The core workflow for clinic staff. Manage all inbound referrals in one place.

### Accessing the Referral Triage Table:
1. Log in with your Clinic Staff credentials.
2. Navigate to the **Operations** tab → **Referral Triage**.
3. You will see the live referral queue.

### Referral Entry Fields:

| Field | Description |
|---|---|
| **Patient Name** | Full name of the referred patient |
| **Referring Clinic** | Source clinic or GP practice |
| **Target Specialist** | Assigned specialist or department |
| **Urgency Level** | `ROUTINE` \| `URGENT` \| `EMERGENCY` |
| **Referral Date** | Date and time the referral was submitted |
| **Status** | `PENDING` \| `ACCEPTED` \| `SCHEDULED` \| `COMPLETED` |

### Actions You Can Take:

| Action | When to Use |
|---|---|
| ✅ **Accept** | Confirm you can take the referral |
| 📅 **Schedule** | Book an appointment and assign a time slot |
| ⬆️ **Escalate** | Flag urgent referrals to the Hospital Admin |
| ❌ **Decline** | Reject with a reason (capacity, wrong specialist, etc.) |

---

## 🔄 2. Processing a New Referral (Step-by-Step)

1. **Review** the incoming referral in the Triage Table.
2. **Check Urgency**: Is it `ROUTINE`, `URGENT`, or `EMERGENCY`?
   - `EMERGENCY` referrals should be escalated immediately to Hospital Admin.
3. **Verify Specialist Availability**: Confirm the target specialist's schedule.
4. **Accept or Decline** the referral using the action buttons.
5. **Schedule** the appointment and assign a date/time.
6. **Notify** the referring clinic — the system sends an automated confirmation.

---

## 👁️ 3. Patient Queue (Read-Only View)

Clinic staff can **view** (but not modify) the live patient queue.

### What You'll See:
- Patient name and ID
- Department and assigned specialist
- Current wait time
- Consultation status (`WAITING` / `IN_PROGRESS` / `COMPLETED`)
- Accessibility requirements badges

> **Note:** Only `HOSPITAL_ADMIN` can modify queue entries. Clinic staff have **read-only** access.

---

## 🚨 4. Missed Follow-Ups (View Access)

Clinic staff can view overdue follow-up patients to proactively reach out.

### How to Use:
1. Navigate to **Operations** → **Missed Follow-Ups**.
2. Review the list of patients with missed appointments.
3. Note patient contact details and preferred language.
4. Coordinate with Hospital Admin to dispatch recall notifications.

> **Recall Dispatch** (SMS/Voice) can only be triggered by `HOSPITAL_ADMIN`. Clinic staff can flag and request dispatch.

---

## 📡 5. FHIR Resource Read Access

Clinic staff have **read access** to patient FHIR records needed for referral coordination.

### Accessible FHIR Resources:

| Resource | Endpoint | Access Level |
|---|---|---|
| Patient Profile | `GET /api/fhir/patient/:id` | Read |
| Appointment | `GET /api/fhir/appointment/:id` | Read |
| ServiceRequest (Referral) | `GET /api/fhir/servicerequest/:id` | Read |
| Practitioner | `GET /api/fhir/practitioner/:id` | Read |
| Full FHIR Bundle | `GET /api/fhir/bundle` | Read |

> ⚠️ Clinic staff **cannot** write or modify FHIR resources. All modifications require `HOSPITAL_ADMIN` role.

---

## 🤖 6. AI Assistant (Staff Use Cases)

Clinic staff can use the AI Chat for internal operational queries.

### Example Queries:
- *"Which floor is the Cardiology department on?"*
- *"What is Dr. Arjun Kumar's consultation schedule?"*
- *"What documents does a patient need for an MRI referral?"*
- *"What is the nearest wheelchair ramp to the Neurology ward?"*

### Language Support:
The AI supports English, Tamil, Hindi, and Telugu — useful when assisting multilingual patients at the front desk.

---

## 📖 7. Medical Simplifier (Front Desk Use)

Help patients at the clinic desk understand their referral letters or doctor notes.

### How to Use:
1. Open the **Medical Simplifier** tab.
2. Paste the clinical text from the referral letter.
3. Click **Simplify** to get a patient-friendly explanation.
4. Share the simplified explanation with the patient verbally.

> ⚠️ Always remind patients to consult their doctor for diagnosis and treatment decisions.

---

## 🔐 8. Role Permissions Summary

As `CLINIC_STAFF`, you have **intermediate permissions**:

| Feature | Access Level |
|---|---|
| AI Chat & Navigation | ✅ Full |
| Medical Simplifier | ✅ Full |
| Care Journey View | ✅ Read |
| Document Vault | ✅ Read (own patients) |
| Patient Queue | ✅ Read-Only |
| Referral Triage | ✅ Accept / Schedule / Escalate |
| Analytics Dashboard | ❌ Not Available |
| AI Insights Widget | ❌ Not Available |
| FHIR Resources | ✅ Read-Only |
| Audit Log Access | ❌ Not Available |
| Recall Dispatch | ❌ View Only |

---

## ⚙️ 9. Key API Endpoints (Clinic Staff)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/operations/referrals` | View referral triage queue |
| `GET` | `/api/operations/patients` | View patient queue (read-only) |
| `GET` | `/api/operations/missed-followups` | View overdue follow-up list |
| `GET` | `/api/fhir/patient/:id` | Read FHIR patient resource |
| `GET` | `/api/fhir/bundle` | Read full FHIR bundle |
| `POST` | `/api/chat` | AI assistant chat |
| `POST` | `/api/simplify` | Medical language simplifier |

---

## ❓ Frequently Asked Questions

**Q: Can I add a new referral from the Clinic Staff portal?**
> Referral intake is managed via the **Referral Triage Table**. Incoming referrals arrive automatically from partner systems. You can accept, schedule, or escalate them.

**Q: Can I see which specialist is available today?**
> Yes. Use the AI Chat to query specialist schedules, or check the FHIR Practitioner resource for the assigned doctor.

**Q: What do I do if a patient arrives without a referral?**
> Log the walk-in in the patient queue and escalate to Hospital Admin for triage assessment.

**Q: Can I communicate with the referring clinic through the system?**
> Currently, automated notifications are sent via the referral workflow. Direct in-app messaging is planned for a future release.

---

## 🆘 Escalation Protocol

If you receive a referral flagged as `EMERGENCY`:
1. **Immediately escalate** using the "Escalate" button in the Triage Table.
2. **Notify Hospital Admin** directly (call the operations desk).
3. **Do not** leave the patient in the `PENDING` queue for more than 5 minutes.
4. Document all escalation actions for the audit trail.

---

*GuardianEye — Seamless Referrals, Faster Care.*
