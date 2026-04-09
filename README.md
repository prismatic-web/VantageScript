# ✦ VantageScript — AI-Powered Script Generation Engine

VantageScript is a premium, high-performance web application that transforms raw ideas into structured, polished scripts for social media (TikTok/YouTube), academic writing (Essays/Theses), and professional presentations.

Powered by **Google Gemini 2.0+**, it utilizes an intelligent prompting engine to handle tone, formality, and specific word-count targets in real-time.

![VantageScript Screenshot](https://raw.githubusercontent.com/Vittal/Vantagescript/main/screenshot.png) *(Placeholder Link)*

## 🚀 Features

- **Interactive 3D Background:** A custom HTML5 Canvas particle network that drifts and responds to theme changes.
- **Glassmorphism UI:** A sleek, semi-transparent design system with high-quality micro-animations.
- **Dynamic Theming:** Instant switching between high-tech "Dark Mode" and a clean "Light Mode".
- **AI-Powered Refinement:** "Make it Punchier" button uses LLM-based rewriting to improve engagement and hook strength.
- **Comprehensive Analysis:** Real-time feedback on reading time, word count, tone (engagement/clarity/emotion), and formality level.
- **Rich Export Options:** One-click export to **PDF**, **DOCX**, or copy to clipboard with formatting.

## 🛠️ Setup & Usage

### Prerequisites
- A modern web browser.
- A **Google Gemini API Key** (Get one for free at [aistudio.google.com](https://aistudio.google.com/app/apikey)).

### Running Locally
Simply open `index.html` in your browser. For the best experience (and to avoid CORS issues with future features), it is recommended to run a local development server:
```bash
# Example using Python
python -m http.server 8000
```

### Configuration
1. Click the **Gear icon** in the top right to open settings.
2. Select your AI Provider (**Gemini** recommended).
3. Paste your API key.
4. Hit **Save**.

## 🛡️ Security & Privacy
VantageScript stores your API keys locally in your browser's `localStorage`. They are never sent to any third-party server besides direct calls to the official Gemini/OpenAI endpoints.

## 📜 License
MIT License. Free to use and modify.
