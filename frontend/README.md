🤖 AI Agent Chat Platform (MERN Stack)

A full-stack AI-powered chat platform where users can create, manage, and interact with custom AI agents.
Each agent has its own system prompt (behavior) and persistent chat memory, providing a real SaaS-like experience.

🚀 Features
🔐 Authentication & Security

User registration & login

JWT-based authentication

Protected routes

Auto logout on session expiry

Secure user-specific data access

🧠 AI Agents (Projects)

Create AI agents with custom system prompts

Edit agent behavior anytime (live updates)

User-specific agents only

Clean REST API design

💬 Chat System

Agent-specific chat sessions

Persistent chat history (MongoDB)

Messages survive page refresh

Optimistic UI updates

Typing indicator & smooth auto-scroll

Graceful error handling

🎨 User Interface

Modern SaaS-style UI using Tailwind CSS

Skeleton loaders & empty states

Responsive design

Professional UX patterns

🛠️ Tech Stack

Frontend

React

React Router

Axios

Tailwind CSS

Backend

Node.js

Express.js

MongoDB (Mongoose)

JWT Authentication

AI Integration

OpenAI API (can be swapped with other LLMs)


▶️ How to Run Locally------------------
1️⃣ Clone the repository
git clone <repo-url>
cd project-folder
2️⃣ Backend setup
cd backend
npm install
npm run dev
3️⃣ Frontend setup
cd frontend
npm install
npm run dev
4️⃣ Open in browser
http://localhost:5173

🔮 Future Improvements ----

Multiple LLM provider support

Agent memory summarization

Streaming responses

File uploads to agents

Deployment (Render / Vercel)

👨‍💻 Author

Ayush Abhinandan
Full-Stack Developer | MERN | AI-Driven Applications