# 🎙️ Cassette Diary — MVP Plan

## 🧭 Project Vision

Cassette Diary is a lightweight web app that listens to your voice notes, transcribes them, and transforms your thoughts into actionable tasks, reflections, and schedules using AI.

It acts like a personal assistant that understands your daily spoken entries and helps you stay organized — without needing to manually write or type anything.

---

## 🎯 Goals

-   **Capture voice**: Let users record short daily reflections or notes.
-   **Transcribe automatically**: Convert audio to text using Whisper API.
-   **Understand & structure**: Use LLaMA to extract key points, routines, and questions.
-   **Display simply**: Show everything in a minimal, diary-style interface.
-   **Interact naturally**: Enable small conversational interactions (“Remind me later”, “Add this to my plan”).

The MVP’s focus is on **speech → transcription → insight → interaction.**

---

## 🧩 Core Tech Stack

**Frontend:** Next.js (React-based, simple and scalable)  
**Backend:** Supabase (authentication, file storage, light API routes)  
**AI Models:**

-   **Whisper API (OpenAI)** — for transcription
-   **LLaMA 3.3 8B (via OpenRouter)** — for text analysis and insight generation  
    **Hosting:** Vercel (frontend) + Supabase (backend)

---

## 🪜 MVP Roadmap

### **Phase 1 — Setup & Foundation**

-   Define MVP scope and primary use cases.
-   Create a simple Next.js app with Supabase integration.
-   Set up API access for Whisper (speech-to-text) and LLaMA (text-to-tasks).

### **Phase 2 — User Flow & Experience**

-   Build the basic UI:
    -   Record voice note
    -   Show transcription
    -   Display AI-generated insights
-   Keep layout minimal and diary-like (clean fonts, calm colors).

### **Phase 3 — AI Processing Chain**

-   Send recorded audio → Whisper for transcription.
-   Send transcribed text → LLaMA for analysis:
    -   Extract routines, actionable items, and questions.
    -   Suggest a simple schedule based on mentioned times.

### **Phase 4 — Interaction Layer**

-   Allow the user to:
    -   Confirm or edit AI-generated checklists.
    -   Receive friendly follow-ups (“What’s your plan for today?”).
-   Store entries and display a timeline of past recordings.

### **Phase 5 — Testing & MVP Launch**

-   Test end-to-end flow with real speech samples.
-   Refine prompts for more reliable LLaMA output.
-   Deploy frontend on Vercel and backend on Supabase.
-   Gather user feedback and iterate.

---

## 🌿 Post-MVP Ideas

-   📅 Auto-generate a daily planner synced with Google Calendar.
-   🪄 Add voice-based commands (“What’s next on my list?”).
-   💬 Sentiment analysis or mood tracking.
-   🧩 Offline/local version using Whisper.cpp + Ollama.

---

## 📅 Suggested Timeline

| Week   | Milestone                                          |
| ------ | -------------------------------------------------- |
| Week 1 | Setup project, Supabase, and API connections       |
| Week 2 | Implement recording and transcription flow         |
| Week 3 | Integrate LLaMA for insight extraction             |
| Week 4 | Build the diary-style frontend and test end-to-end |
| Week 5 | Launch MVP and gather initial feedback             |

---

**Cassette Diary — Simplify your thoughts, one voice note at a time.**
