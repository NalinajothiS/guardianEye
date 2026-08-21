# 🩺 GuardianEye — Patient Guide

> **"Your intelligent companion through every step of your healthcare journey."**

---

## 👤 Who Is This Guide For?

This guide is written for **patients** using the GuardianEye platform to navigate hospitals, understand medical information, and track their care journey.

**Demo Account:**
| Field | Value |
|---|---|
| **Email** | `patient@guardianeye.health` |
| **Password** | `guardian123` |
| **Default User** | Harini Sundararaman |

---

## 🌟 What Can You Do As a Patient?

As a patient, you have access to the following features:

| Feature | Description |
|---|---|
| 🤖 AI Assistant Chat | Ask questions in your language and get instant answers |
| 🎙️ Voice Navigation | Speak your query — the assistant listens and responds |
| 🗺️ Interactive Hospital Map | Visualize your route across floors |
| 📖 Medical Simplifier | Understand complex medical terms in plain language |
| 🛤️ Care Journey Timeline | Track your end-to-end care pathway |
| 📂 Document Vault | Access your health documents securely |

---

## 🤖 1. AI Assistant Chat

The AI Assistant helps you find:
- **Departments** (Cardiology, Neurology, Radiology, etc.)
- **Doctors** and their schedules
- **Rooms** and floor locations
- **Services** like labs, pharmacies, and imaging

### How to Use:
1. Log in and navigate to the **Chat** tab.
2. Type or speak your query — e.g., *"Where is Dr. Priya Sharma's clinic?"*
3. The AI will return:
   - Department name and floor number
   - Room number and nearest elevator
   - Estimated walking time
   - Turn-by-turn directions

### Supported Languages:
| Language | Code |
|---|---|
| English | `en-US` / `en-IN` |
| Tamil | `ta-IN` |
| Hindi | `hi-IN` |
| Telugu | `te-IN` |

---

## 🎙️ 2. Voice Assistant

Use your voice instead of typing.

### How to Use:
1. Click the **microphone icon** to open the Voice Assistant modal.
2. Select your preferred **language** from the dropdown.
3. Click **Start Listening** and speak your query.
4. The system will transcribe your speech, process it, and speak back the answer.

### Features:
- 🔊 Real-time audio waveform visualizer
- 💬 Automatic speech-to-text transcription
- 🗣️ Text-to-speech spoken responses
- 🔄 Bidirectional conversation support

> **Accessibility Note:** Voice navigation is optimized for users with visual impairments or difficulty using touch/keyboard inputs.

---

## 🗺️ 3. Interactive Hospital Map

Navigate the hospital visually across 4 floors.

### How to Use:
1. Go to the **Map** tab.
2. Your AI-suggested route will be shown as an animated line.
3. Use the **floor selector** to switch between:
   - Ground Floor
   - Floor 1
   - Floor 2
   - Floor 3

### Map Legend:
| Color | Meaning |
|---|---|
| 🟦 Blue | Clinical Departments |
| 🟩 Green | Elevators / Lifts |
| 🟨 Yellow | Pharmacies / Diagnostic Labs |
| 🟥 Red | Emergency / Critical Care |
| ⬜ Grey | Corridors / Waiting Areas |

---

## ♿ 4. Accessibility Modes

GuardianEye supports special navigation modes for different needs.

| Mode | What It Does |
|---|---|
| **Wheelchair User** | Avoids all stairs; routes via elevators, ramps, and wide auto-doors |
| **Blind / Low Vision** | Provides voice-guided step-by-step cues with acoustic landmarks |
| **Deaf / Hard of Hearing** | Shows visual wayfinding indicators and high-visibility text beacons |
| **Elderly User** | Uses large typography, minimal distance routes, and adds resting bench stops |

### How to Set Your Accessibility Mode:
1. Go to your **Profile / Settings**.
2. Select your mobility or sensory preference.
3. All navigation routes will automatically adapt.

---

## 📖 5. Medical Language Simplifier

Confused by medical jargon from your doctor's notes or reports?

### How to Use:
1. Navigate to the **Medical Simplifier** tab.
2. Paste or type the medical term or phrase.
3. Click **Simplify** — the AI will explain it in clear, compassionate language.

### Examples:
| Medical Term | Plain Language Explanation |
|---|---|
| *"Hypertension with elevated systolic BP"* | "Your blood pressure is higher than normal and needs monitoring by your doctor." |
| *"Follow-up with cardiology for arrhythmia"* | "Please visit a heart specialist to check an irregular heartbeat." |
| *"CBC with differential — leukocytosis noted"* | "Your white blood cell count is higher than normal, which may indicate an infection." |

> ⚠️ **Safety Note:** The Medical Simplifier **never diagnoses diseases** or **prescribes treatments**. It only explains existing clinical terminology.

---

## 🛤️ 6. Care Journey Timeline

Track your complete care pathway from arrival to follow-up.

### Typical Care Journey:
```
Registration → Specialist Consult → ECG / Imaging → Blood Lab → Follow-Up
```

### Features:
- ✅ Visual milestone progress tracker
- ⏱️ Estimated time for each step
- 🗺️ Navigation shortcut button for each room
- 🔔 Status updates as milestones are completed

### How to View Your Journey:
1. Go to the **Care Journey** tab.
2. Your personalized care pathway is displayed as a timeline.
3. Click any step to get navigation directions to that location.

---

## 📂 7. Document Vault

Access your health documents securely in one place.

### What You'll Find Here:
- Lab test results
- Prescription history
- Referral letters
- Imaging reports (X-ray, MRI, CT)

### Security:
- All documents are stored with **JWT authentication**.
- Only you (the authenticated patient) can view your records.
- Access is logged in the HIPAA-aligned **Audit Trail**.

---

## 🔒 Privacy & Security

GuardianEye is designed with patient privacy as a core principle:

- 🔐 **JWT Authentication**: Every session is secured with a signed token.
- 📋 **HIPAA-Aligned Audit Logging**: All data access events are recorded.
- 🏥 **HL7 FHIR R4 Standard**: Your health data follows international interoperability standards.
- 🚫 **No Data Sharing**: Your information is never shared without consent.

---

## ❓ Frequently Asked Questions

**Q: Can I use GuardianEye in Tamil?**
> Yes! Switch to Tamil in the language selector. The AI responds in Tamil via TTS.

**Q: What if the app doesn't understand my voice?**
> Try speaking slowly and clearly in a quiet environment. You can also type your query in the chat box.

**Q: Is my medical data safe?**
> Yes. All data is encrypted and access is role-restricted. Only you and your authorized care team can view it.

**Q: Can I see my appointment history?**
> Yes. Your appointment and encounter history is available via the FHIR Patient record section.

---

## 📞 Support

If you encounter issues:
- Use the **AI Chat** to ask for help navigating the app.
- Contact your hospital's reception desk for in-person assistance.
- For technical issues, report via the **Help & Feedback** section in the app.

---

*GuardianEye — Guiding Every Patient Through Healthcare, Intelligently.*
