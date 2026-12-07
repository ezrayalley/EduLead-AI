<div align="center">

# 🤖 EduLead AI 🎓

### AI tool that fast-tracks the work of teachers and school leaders

A full-stack, AI-powered platform that helps **teachers** plan lessons, build assessments and create learning games, and helps **school managers** draft notices, agendas and duty rosters, each tailored to the user's own context.

![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react&logoColor=black)
![FastAPI](https://img.shields.io/badge/FastAPI-Python-009688?logo=fastapi&logoColor=white)
![Gemini](https://img.shields.io/badge/Google-Gemini%20API-4285F4?logo=google&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

<img width="800" alt="EduLead AI preview" src="https://github.com/user-attachments/assets/68c511f6-a46f-4c39-a66a-fcfee04deb60" />

</div>

---

## 🌟 Overview

Teachers and school leaders spend a large share of their time on routine writing: lesson plans, test items, notices, meeting agendas and rosters. **EduLead AI** uses generative AI to produce first drafts of this material from a few details the user provides, so that educators can spend their time on teaching and leading.

> 🚀 **Plan lessons, generate educational games, create assessments, manage school activities, draft meeting agendas and write school notices with the help of AI.**

---

## ✨ Features

### 👩‍🏫 Teacher Tools

| Tool | What it does |
|---|---|
| 📚 **AI Lesson Plan Generator** | Produces a lesson plan for a chosen education level, class, subject and topic. |
| 📝 **AI Test Question Generator** | Creates assessment questions by topic, question type and difficulty level. |
| 🎮 **AI Teaching Games** | Generates classroom games by subject, topic, game type and difficulty. |

### 🏫 School Manager Tools

| Tool | What it does |
|---|---|
| 📢 **School Notice Generator** | Drafts notices for a chosen audience. |
| 📅 **Meeting Agenda Generator** | Builds an agenda for a given meeting type, audience, date and duration. |
| 👥 **Staff Duty Roster Generator** | Prepares staff duty rosters for school activities. |

### 🎛️ Context-aware generation

Every tool adapts its output to inputs supplied by the user:

`Education level` · `Class` · `Subject` · `Topic` · `Game type` · `Difficulty level` · `Question type` · `Meeting type` · `Intended audience` · `Date and duration`

---

## 🧭 Why I Built This: Research Context

EduLead AI is a practical starting point for a question I want to study further: **how can generative AI support the work of educators in a way that is useful, trustworthy and pedagogically sound?**

Design principles behind the platform:

- **Teacher in the loop:** the AI drafts, and the educator reviews, edits and decides.
- **Structured context over free-form prompts:** form fields (level, class, subject, difficulty) guide the model, which keeps outputs relevant and lowers the skill needed to get a good result.
- **Two roles, two workflows:** teaching tasks and school-leadership tasks have different needs, so each has its own tools.
- **Low barrier to adoption:** a simple web interface that needs no technical knowledge.

### Open research questions this work points to

- Do AI-generated lesson plans and assessments match curriculum standards and the intended difficulty?
- How much time do educators save, and how much editing do the drafts need?
- How does the structure of the input affect the quality and consistency of the output?
- What support do educators need to judge and correct AI-generated content?
- How can such tools be adapted for schools with limited resources and connectivity?

> 📌 **Status:** these questions are not yet answered. The platform is a working prototype and has not been formally evaluated with users.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    A[👩‍🏫 Teacher or<br/>school manager] --> B[⚛️ React + Vite<br/>frontend]
    B -->|JSON request| C[🚀 FastAPI backend<br/>Pydantic validation]
    C -->|structured prompt| D[(🤖 Google Gemini API)]
    D --> C
    C -->|generated content| B
    B --> A
```

- **Frontend (React, Vite, JavaScript, CSS):** forms collect the user's context and show the generated content.
- **Backend (Python, FastAPI, Uvicorn):** Pydantic validates each request, the server builds a prompt for the chosen tool and calls Gemini.
- **Why a backend:** the Gemini API key stays on the server and never reaches the user's browser.

---

## 🔧 Technologies Used

| Layer | Technology |
|---|---|
| **Frontend** | React ⚛️ · Vite ⚡ · JavaScript 💻 · CSS 🎨 |
| **Backend** | Python 🐍 · FastAPI 🚀 · Uvicorn 🌐 · Pydantic |
| **AI** | Google Gemini API 🤖 |
| **Tools** | Visual Studio Code · Git · GitHub |

---

## 🚀 Getting Started

### Prerequisites
- Node.js and npm
- Python 3.9 or newer
- A free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
```
Create a `.env` file in the backend folder:
```
GEMINI_API_KEY=your_key_here
```
Start the server:
```bash
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Open the local address shown in the terminal.

> ⚠️ **Never commit your API key.** Keep `.env` in `.gitignore`.

---

## ⚠️ Limitations

- **AI output:** generated plans, questions and games need review by a qualified educator before use.
- **Internet and API access:** the tools need a connection to the Gemini API.


---

## 🔮 Future Work

- 🧪 Pilot study with teachers and school leaders to measure usefulness, time saved and trust
- 📚 Ground generation in curriculum documents (retrieval-augmented generation)
- ✏️ Editing, saving and exporting of generated content
- 🌍 Support for more languages and for low-connectivity settings
- 📊 Tools that help educators check the quality and alignment of AI output

---

## 📜 License

This project is licensed under the **MIT License**. See the `LICENSE` file for details.

---

## 👨‍💻 Creator

**Ezra Yalley**

📧 [ezra.yalley@gmail.com](mailto:ezra.yalley@gmail.com)

For feedback, collaboration, suggestions or inquiries, get in touch.

---

<div align="center">

🌟 *Empowering teachers. Simplifying school management. Transforming education through AI.* 🌟

</div>
