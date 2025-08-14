
# Scaler Mentor Chat — Conversational Funnel (V1, Static)

**What it is:** A chat-first, mobile-friendly funnel that captures intent without forms, computes a fit score, recommends a class, generates a follow-up email, and logs leads locally (CSV export). No backend required.

## Pages
- `index.html` — tiny launcher
- `chat.html` — mentor-like chat (quick replies + free text)
- `result.html` — personalized plan + email draft + print to PDF
- `leads.html` — local lead log + filter + CSV export

## Deploy (Vercel, no build)
- Upload files at repo root.
- Vercel → New Project → Framework “Other” → Build Command: *(empty)* → Output: `/`.
- Open `/`, `/chat.html`, `/result.html`, `/leads.html`.
