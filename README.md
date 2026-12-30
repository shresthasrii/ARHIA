# ARHIA / ARHIEA — Adaptive Road and Human Intelligence Emergency Assistant

**SIH Domain**: SIH2611 — Assistive Technologies and Inclusive Innovation  
**Problem Statement ID**: SIH26204  
**Problem Statement**: AI-Powered Personal Assistant for Proactive Daily Task Automation and Inclusive Accessibility  
**One-Page Abstract**: See [PROJECT_ABSTRACT.md](./PROJECT_ABSTRACT.md)

---

## 🌟 Overview

**ARHIA (ARHIEA)** is an agentic, multimodal Windows AI Personal Assistant designed for **real-time emergency response**, **environmental spatial perception**, **proactive desktop automation**, and **inclusive accessibility**.

It pairs deterministic sub-millisecond local routing with frontier multimodal models (Google Gemini, Claude 3.5 Sonnet, GPT-4o, DeepSeek R1, Llama 3.3 via Direct Gemini API or OpenRouter), an embedded **Offline Neural Knowledge Engine**, and a **Black / Silver / Red HUD UI**.

Users can speak or type naturally without memorizing commands:
- *"Emergency SOS"* / *"Brake failure!"* / *"How to do CPR?"* → Instant offline road/medical triage protocols, 110 BPM CPR metronome, GPS SOS report on Desktop, and WhatsApp dispatch link
- *"What time is it?"* → Exact Windows system clock (zero LLM hallucination)
- *"What do you see?"* / *"Where is my phone?"* → Real-time YOLOv5m / YOLOX ONNX vision & spatial visual memory
- *"Remember that my blood group is O+"* / *"What is CPR?"* → Persistent Neural Brain Studio continuous learning & recall
- *"Book a flight to Delhi tomorrow"* → Multi-turn airport/IATA flight routing (Google Flights, MakeMyTrip, Skyscanner, Expedia)
- *"Play Believer by Imagine Dragons"* → Direct YouTube playback card & launch
- *"Give me directions to Bangalore Airport"* → Google Maps directions with auto-resolved origin
- *"Create a Python calculator on my Desktop"* → Generates complete working `.py`, `.docx`, `.xlsx`, or `.md` files
- *"Remind me tomorrow at 5 PM to submit my assignment"* → User-defined reminder with live countdown alerts
- *"Goodbye"* → Polite farewell & graceful self-shutdown

---

## 🏗 Architecture

```
                                  ┌──────────────────────────────────────────┐
                                  │   ARHIA Desktop UI (React 18 + Tailwind) │
                                  │  - Black / Silver / Red HUD + AuraCore   │
                                  │  - Emergency SOS Drawer + 110 BPM CPR    │
                                  │  - Neural Brain Studio & Visual Memory   │
                                  │  - Camera HUD (Live Detection Boxes)     │
                                  │  - Accessibility (High-Contrast/Dyslexia)│
                                  └────────────────────┬─────────────────────┘
                                                       │ WebSocket (/ws) & REST
                                                       ▼
                                  ┌──────────────────────────────────────────┐
                                  │           FastAPI Core Engine            │
                                  └────────────────────┬─────────────────────┘
                                                       │
        ┌───────────────────┬──────────────────────────┼──────────────────────────┬───────────────────┐
        ▼                   ▼                          ▼                          ▼                   ▼
┌──────────────┐    ┌──────────────┐           ┌──────────────┐           ┌──────────────┐    ┌──────────────┐
│  Perception  │    │  Intel Router│           │Visual Memory │           │Tool Registry │    │Assistant Svc │
├──────────────┤    ├──────────────┤           ├──────────────┤           ├──────────────┤    ├──────────────┤
│• Web Speech  │    │• Determin-   │           │• YOLOv5m /   │           │• Emergency   │    │• Real Clock  │
│  + Faster-   │    │  istic Fast  │           │  YOLOX ONNX  │           │  SOS & CPR   │    │• Reminders   │
│  Whisper STT │    │  Local Path  │           │• LocateAny-  │           │• App Finder  │    │  (User-Def)  │
│• Edge-TTS /  │    │• Gemini /    │           │  thing Hook  │           │• Flights/Maps│    │• Neural Brain│
│  Windows SAPI│    │  OpenRouter  │           │• Spatial Rel │           │• YouTube     │    │  (24 Seeded) │
│• OpenCV /    │    │• Open Knowl- │           │• Privacy     │           │• File Engine │    │• Routines    │
│  mss Screen  │    │  edge + DDG  │           │  Shutter Det │           │• PyAutoGUI   │    │• PBKDF2 Auth │
└──────────────┘    └──────────────┘           └──────────────┘           └──────────────┘    └──────────────┘
```

---

## 🚀 Key Capabilities

### 1. Life-Safety & Road Emergency Center
- **Voice & Dashboard SOS Beacon**: Captures GPS coordinates, pulls medical profile & emergency contacts, saves an incident report (`ARHIEA_SOS_REPORT_*.txt`) to Desktop, and builds a pre-filled WhatsApp dispatch link.
- **Offline Emergency Protocols**: Instant action guidance for `brake_failure`, `aquaplaning`, `tyre_blowout`, `cpr`, `choking_heimlich`, `severe_bleeding`, `burns`, and `road_accident` Golden Hour triage.
- **Interactive 110 BPM CPR Metronome**: Web Audio oscillator cadence + `30` compression counter in the Emergency Center.

### 2. Neural Brain Studio & Autonomous Knowledge Engine
- **24 Pre-Seeded Curriculum Concepts** spanning Road & Emergency Intelligence, CS & AI, Physics, Biology, Math, and Space History (`backend/services/knowledge_engine.py`).
- **Lifelong Learning**: Teach concepts conversationally, via the **AI Brain** UI drawer, or via CLI (`python train_knowledge.py`), plus document chunk ingestion and Wikipedia/DuckDuckGo auto-caching.

### 3. Environmental Vision & Spatial Visual Memory
- **Camera OFF by default** with physical shutter / covered-lens detection (`is_frame_covered_or_blank`).
- **Local ONNX Neural Inference**: Ships cached `yolov5m.onnx`, `yolov5s.onnx`, and `coco-yolox_tiny.onnx` in `backend/models_cache/` with live WebSocket bounding boxes (`live_detections`) and in-hand skin-overlap classification.
- **Short-Term Spatial Visual Memory**: Stores semantic object placements (`in hand`, `on the desk`, `on the wall`, `on the bed`, `on the floor`) in SQLite without saving raw video.

### 4. Windows Automation, Tools & Scheduling
- **28 Registered Tools** across app discovery/launch (`app_launcher.py`), browser/YouTube/Maps (`browser_tools.py`), IATA flight booking (`flight_tools.py`), multi-format file creation (`file_tools.py`), GUI input automation (`computer_tools.py`), symbolic/AST math & calculus (`math_tools.py`), emergency protocols (`emergency_tools.py`), reminders (`reminder_tools.py`), and Windows system controls (`system_tools.py`).
- **Strictly User-Defined Reminders**: Backed by SQLite + APScheduler (3-second polling) synced to the Windows clock.

### 5. Inclusive Accessibility & Carbon-Crimson-Silver UI
- **High-Contrast Black / Silver / Red Theme** with metallic chrome gradients and red pulse/scanline telemetry.
- **Large Text**, **OpenDyslexic Font**, **Voice-First Mode** (Edge-TTS + Windows SAPI fallback with instant Speech Barge-In), and **Simplified UI Mode**.

---

## 📦 Installation & Quick Start

### Prerequisites
- Windows 10 / 11
- Python 3.11+
- Node.js 18+ (optional; prebuilt assets are included in `frontend/dist/`)

### 1. Configure Environment
Copy `.env.example` to `.env` and optionally add your `GEMINI_API_KEY` or `OPENROUTER_API_KEY` (works offline without keys via the Autonomous Knowledge Engine):
```powershell
copy .env.example .env
```

### 2. Start ARHIA
Run via PowerShell or batch launcher:
```powershell
.\run_arhiea.ps1
```
Or launch the FastAPI server directly:
```powershell
.\.venv\Scripts\python.exe -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```
Open **http://127.0.0.1:8000** in your browser.

---

## 🧪 Verification & Testing

Run the automated pytest suite (71 unit, router, auth, emergency, flight, knowledge, vision, and API endpoint tests):
```powershell
.\.venv\Scripts\python.exe -m pytest tests/ -v
```

| Test Prompt | Expected Action |
|---|---|
| `"Brake failure!"` / `"How to do CPR?"` | Opens Emergency Center with offline protocol |
| `"What time is it?"` | Reads exact Windows system clock |
| `"What date is today?"` | Reads current system day and date |
| `"Open Chrome"` | Launches Google Chrome |
| `"Play Believer by Imagine Dragons"` | Opens YouTube playback card |
| `"Book a flight to Delhi tomorrow"` | Runs multi-turn IATA flight booking redirect |
| `"Create a Python calculator on my Desktop"` | Generates `calculator.py` on Desktop |
| `"Turn on the camera"` / `"What do you see?"` | Activates webcam HUD & updates visual memory |
| `"Where is my phone?"` | Queries spatial visual memory |
| `"Remind me tomorrow at 5 PM to submit assignment"` | Schedules user-defined reminder |
| `"Remember that my blood group is O+"` | Saves fact into Neural Brain SQLite memory |

---

## 🔒 Safety & Privacy Principles
1. **Typed Tool Execution**: System actions execute through a validated `@registry.register` tool registry.
2. **No Raw Video Retention**: Camera processing extracts semantic spatial metadata without archiving video streams.
3. **Graceful Self-Shutdown**: Only stops assistant services/threads cleanly without triggering OS shutdown.
4. **Offline Resilience**: Emergency protocols, CPR metronome, clock, math engine, file tools, ONNX vision, SAPI speech, seeded brain knowledge, and Indian state vector boundary cache (`shapes_cache.json`) operate offline.
