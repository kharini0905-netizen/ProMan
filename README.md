# ProMan — ClickUp + Slack Hybrid All-in-One Workspace

**ProMan** is an all-in-one productivity and team collaboration suite that bridges the gap between project management (**ClickUp**) and real-time team communication (**Slack**), complete with **secured authentication**, **meetings**, **AI copilot**, **expense tracking**, and **calendars**.

Built with React 18, TypeScript, Vite, Tailwind CSS, and Lucide Icons, ProMan is designed to **run effortlessly in VS Code** and be **accessible from anywhere** (desktop, tablet, mobile).

---

## 🔒 Security & Mandatory Login

ProMan now features a secured authentication and data protection layer:
* **Mandatory Login on Launch**: Opening the app presents a secure **Sign In / Create Account** screen. Unauthenticated visitors cannot access workspace data.
* **Anyone Can Create an Account**: Anyone can register a new account with their Full Name, Email, Password, and Role/Department.
* **1-Click Demo Profiles**: Quick sign-in buttons for team roles:
  * 👑 **Harini (Product Lead)**: `harini@proman.io` (Password: `password123`)
  * 💻 **Alex Chen (Senior Fullstack)**: `alex@proman.io` (Password: `password123`)
  * 🎨 **Sarah Connor (UI/UX Designer)**: `sarah@proman.io` (Password: `password123`)
  * 📊 **Priya Sharma (Finance & Ops)**: `priya@proman.io` (Password: `password123`)
* **Secure Logout**: Easily log out anytime via the **Header profile pill**, **Sidebar bottom footer**, or **Settings Modal**.
* **Protected Local Persistence**: User accounts, sessions, tasks, expenses, and chats are safely stored and isolated in browser storage (`localStorage`).

---

## ✨ Key Workspace Features

### 1. 📋 ClickUp-Style Tasks & Sprint Boards
* **Kanban Board**: Drag-and-drop workflow across Backlog, To Do, In Progress, In Review, and Completed.
* **List View**: High-density table with inline status changers, priority badges (Urgent, High, Normal, Low), due dates, and assignee selectors.
* **Priority & Checklist**: Mark items as Urgent (Red), High (Amber), Normal (Blue), or Low (Gray), with interactive subtasks and progress bars.

### 2. 💬 Slack-Inspired Communication Hub
* **Channels & Direct Messages**: Real-time communication channels (`#general`, `#dev-engineering`, `#design-critique`, `#finance-expenses`) and 1-on-1 private messaging.
* **Reactions & Formatting**: Emoji reactions (👍, ❤️, 🚀, 🔥, 👀, 🎉), markdown code snippets, bold, italic, and attachments.
* **AI Channel Summarization**: Click the "AI Summary" button to get an instant executive brief of channel conversations.

### 3. 🎥 Meeting Scheduler & Virtual Conference Rooms
* **Schedule & Assign**: Set meeting date, start time, duration, and assign attendees from your team.
* **Integrated Virtual Room**: Join interactive conference rooms with simulated webcam feeds, microphone/camera toggles, screen sharing, live agendas, and collaborative meeting notes.
* **Direct Calendar Sync**: Scheduled meetings automatically display on the unified calendar.

### 4. 🤖 ProMan AI Workspace Copilot
* **Multi-Turn Assistant**: Dedicated AI modal accessible via `Ctrl+/` or top bar.
* **Workspace Intelligence**: Deeply connected to your tasks, upcoming meetings, chat history, and expenses.
* **One-Click Task Conversion**: Turn any AI suggestion or meeting note into a ClickUp task instantly.
* **Dual Engine**: Works out-of-the-box with a high-fidelity local NLP engine, or optionally connects to Google Gemini 1.5/2.0 Flash via API Key in Settings.

### 5. 💰 AI Expense Assistant & Budget Tracker
* **Natural Language Logging**: Type naturally like *"Spent $45 on team lunch at Subway"* or *"Paid $120 for AWS hosting"* — ProMan AI auto-extracts the amount, category, merchant, and logs it!
* **Budget Burn Gauge**: Real-time visual progress bar tracking spend against your monthly allowance.
* **Category Breakdown**: Spending analytics across Software, Travel, Meals, Hardware, and Marketing.
* **Reimbursement Workflow**: Track approval statuses (Approved, Pending, Reimbursed).

### 6. 🗓️ Unified Calendar
* **Consolidated Schedule**: Combines Scheduled Meetings (Blue), Task Deadlines (Green/Amber), and Expense Due Dates (Purple) in an interactive monthly grid.
* **Quick Day Drawer**: Click any date to view all events or schedule new meetings/tasks.

---

## 🚀 Running in VS Code

ProMan is pre-configured with native VS Code tasks and launch profiles:

### Method 1: One-Click Launch in VS Code
1. Open the project folder in VS Code (`File -> Open Folder -> ProMa`).
2. Press **`Ctrl + Shift + B`** (or go to `Terminal -> Run Build Task...`).
3. Select **"Start ProMan (Vite Dev Server)"**.
4. Open [http://localhost:3000](http://localhost:3000) in your browser!

### Method 2: Integrated Terminal
Open the VS Code Terminal (`Ctrl + ~`) and run:
```powershell
npm run dev
```

---

## 📱 Accessing ProMan From Anywhere (Mobile, Tablet, Remote)

The dev server is configured with `--host 0.0.0.0`, making it accessible across your entire local network:

1. Connect your **phone or tablet** to the same Wi-Fi network as your computer.
2. Open Safari or Chrome on your phone.
3. Type:
   ```
   http://192.168.43.240:3000
   ```
4. You will see the secure login page and full responsive workspace from anywhere!
