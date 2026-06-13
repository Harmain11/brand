# 🚀 Brand Prospector AI: Setup Guide

This tool uses AI to research brand contact info and wholesale policies.

## 💻 Local Development (VS Code)

To run this on your own computer, follow these steps:

### 1. Prerequisites
*   Install **[Node.js](https://nodejs.org/)** (Recommended: LTS version).
*   Install **[VS Code](https://code.visualstudio.com/)**.

### 2. Setup Folder
1.  Create a new folder on your computer named `brand-prospector`.
2.  Open VS Code, go to `File > Open Folder`, and select that folder.
3.  Create the files (App.tsx, index.html, etc.) and paste the code into them.

### 3. Setup Environment Key
1.  Create a new file in the root folder named `.env`.
2.  Inside `.env`, paste this line (replacing the placeholder with your real key):
    ```env
    VITE_API_KEY=your_gemini_api_key_here
    ```

### 4. Install & Run
1.  Open the Terminal in VS Code (`Ctrl + ~` or `Terminal > New Terminal`).
2.  Type this command to install the tools:
    ```bash
    npm install
    ```
3.  Type this command to start the app:
    ```bash
    npm run dev
    ```
4.  VS Code will give you a link (usually `http://localhost:3000`). Click it to see your app!

---

## 🔗 Replit & GitHub Sync

1.  **Import**: Use "Import from GitHub" on Replit.
2.  **Secrets**: Add `API_KEY` to Replit's "Secrets" (Padlock) tool.
3.  **Run**: Click the green "Run" button.

---

### 🛠️ Tech Stack
- **React 19** & **Vite**: Ultra-fast frontend setup.
- **Tailwind CSS**: Modern styling.
- **Google Gemini 1.5 Flash**: AI-powered web research.
