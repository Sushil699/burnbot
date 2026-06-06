# BurnBot 🔥 | Ultimate AI Roast Generator

BurnBot is a premium, interactive web application that generates savage, highly customized roasts. It runs entirely client-side using pure HTML, Vanilla CSS, and JavaScript.

## Features

- **Offline Mode**: Includes 50+ hand-crafted, high-fidelity dynamic roast templates across 6 main categories (General, Developer, Gym Bro, Influencer, Corporate, Gamer) and 3 heat/severity levels.
- **AI Fusion Mode**: Seamlessly integrates with the Google Gemini API (client-side) to generate unique, context-aware roasts on the fly.
- **Visuals & Audio**: 
  - Rich cyberpunk-volcanic dark mode with glassmorphic elements and glowing indicators.
  - Floating background ember particle animations.
  - Live sound effect synthesis using the Web Audio API.
  - Mocking robot Text-to-Speech voice readout of the roasts.
- **Utilities**: 
  - One-click copy to clipboard with floating toast notifications.
  - Quick share buttons to post on X (formerly Twitter) or send via WhatsApp.
  - History log tracking your recent burns.

---

## Local Setup & Development

Since this project has no backend servers or compilation build steps, running it locally is incredibly simple:

### Method 1: Direct Execution
Simply open the `index.html` file in any modern web browser.

### Method 2: Local HTTP Server (Recommended)
To prevent CORS restrictions in case you decide to extend the project with assets, you can run a lightweight server:

**Using Python:**
```bash
python -m http.server 8000
```
Then visit: `http://localhost:8000`

**Using Node.js (npx):**
```bash
npx live-server
```

---

## AI Mode Configuration

To activate AI Mode:
1. Turn on the **AI Fusion Mode** toggle in the main panel.
2. If this is your first time, a settings modal will appear prompting you for a **Gemini API Key**.
3. Obtain a free API key instantly from [Google AI Studio](https://aistudio.google.com/).
4. Enter your key and click **Save Settings**.
5. Your key is stored securely inside your browser's local storage (`localStorage`) and never leaves your computer.

---

## Deploying to Vercel

Vercel makes deploying static websites quick and free. Here are the two primary ways to deploy:

### Method 1: Using the Vercel CLI (Super Fast)
1. Open your terminal in this directory.
2. Install Vercel globally (if not already installed):
   ```bash
   npm install -g vercel
   ```
3. Run the deployment command:
   ```bash
   vercel
   ```
4. Follow the command prompt instructions:
   - Link to a new project: **Yes**
   - Project Name: **burnbot**
   - Directory: **./**
   - Override default settings: **No**
5. Once deployment completes, run the following to go live to production:
   ```bash
   vercel --prod
   ```

### Method 2: Deploying via GitHub (Recommended for automatic updates)
1. Create a new repository on [GitHub](https://github.com).
2. Commit and push this directory to your new repository:
   ```bash
   git init
   # Add your remote origin url
   git remote add origin <your-github-repo-url>
   git add .
   git commit -m "Initial commit for BurnBot"
   git branch -M main
   git push -u origin main
   ```
3. Go to [Vercel](https://vercel.com) and sign in.
4. Click **Add New...** -> **Project**.
5. Import your GitHub repository.
6. Click **Deploy**. Vercel will automatically host the static files, and any future push to your repository will auto-deploy updates!
