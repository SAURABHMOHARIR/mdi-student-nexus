---
description: How to deploy the static website to the web
---

This workflow describes two easy ways to deploy your MDI Student Nexus app.

### Option 1: Netlify Drop (Easiest, No Tools)

1. Open [Netlify Drop](https://app.netlify.com/drop) in your browser.
2. Open your file explorer to `c:\Users\saura\google-antigravity`.
3. Drag and drop the `google-antigravity` folder (or just the contents: `index.html`, `css`, `js`) onto the Netlify page.
4. Your site will be live in seconds!

### Option 2: Vercel CLI (Professional)

If you have Node.js installed, you can deploy from the terminal:

1. Run the deployment command:
// turbo
2. npx vercel@latest deploy

   - Select **Yes** to set up and deploy.
   - Select **No** to link to existing project (since it's new).
   - Enter `mdi-student-nexus` as the project name.
   - Press **Enter** to accept default settings (directory `./`).
