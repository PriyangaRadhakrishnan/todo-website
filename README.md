# ⚡ SYS.TASK_MGR - Neural Link Task Manager

A high-performance, industrial-grade personal task management system with a Cyberpunk aesthetic. Built for system operators who need to synchronize their objectives across the matrix.

![Cyberpunk Dashboard Mockup](https://raw.githubusercontent.com/PriyangaRadhakrishnan/todo-website/main/public/preview.png) *(Note: Add your own screenshot link here later)*

## 🚀 Key Features

- **Personal Neural Cache (Auth):** Secure, multi-user support with JWT-based session management. Each user has their own private data stream.
- **Objective Fracturing (AI):** Leverages OpenAI to automatically break down complex task directives into manageable, actionable fragments.
- **Thematic UI:** Premium "Industrial-Neon" aesthetic featuring glassmorphism, CRT scanline effects, and dynamic CSS animations.
- **Auto-Archive Logic:** Intelligent system cleanup that archives resolved objectives after 72 hours of inactivity.
- **Responsive Terminal:** Fully optimized for mobile and desktop "deck" viewing.

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS / Custom CSS3 Animations
- **Database:** SQLite with Prisma ORM
- **AI Brain:** OpenAI API (GPT-3.5/4)
- **Auth:** Custom JWT + Next.js Middleware

## 📡 Installation & Deployment

### 1. Clone the repository
```bash
git clone https://github.com/PriyangaRadhakrishnan/todo-website.git
cd todo-website
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Neural Link (Environment Variables)
Create a `.env` file in the root directory:
```env
DATABASE_URL="file:./dev.db"
OPENAI_API_KEY="your_openai_api_key_here"
JWT_SECRET="your_custom_secret_key"
```

### 4. Initialize Database
```bash
npx prisma migrate dev --name init
```

### 5. Boot the System
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to access the system.

## 📜 System Terminology

- **Resolve:** Mark an objective as completed.
- **Fracture:** Utilize AI to break down a task.
- **Purge:** Permanently delete a task from the system memory.
- **Terminate Session:** Securely log out of the current neural link.

---
**Developed by [Your Name]** 
*This is my first full-stack project, exploring the intersection of immersive UI design and AI integration.*
