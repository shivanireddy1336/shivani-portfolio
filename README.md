# Shivani Nyalakonda: Portfolio

React + Vite + Tailwind CSS + Framer Motion + Lucide icons.

## Run locally (VS Code)
1. Install Node.js 18+ from nodejs.org.
2. File > Open Folder, choose this folder, then open the terminal (Ctrl+`).
3. `npm install`
4. `npm run dev` and open the URL it prints (usually http://localhost:5173).

## Where things live
- All text, links and project details: `src/data/content.js`
- Photo: `public/assets/profile.jpg` (replace the file to change it)
- Resume: `public/Shivani_Nyalakonda_Resume.pdf` (replace the file to update it)

## Contact form
The form posts to Formspree (`contact.formEndpoint` in `src/data/content.js`). "Message sent" appears only after Formspree confirms the submission; failures show an error and keep the visitor's text. If you clear the endpoint, the form falls back to opening the visitor's email app and never claims a message was sent.
Formspree emails you each submission; check spam on the first one and confirm your email in the Formspree dashboard if asked.

## Add later
GitHub repository links for each project (`github`), a live demo (`demo`), certificate years and credential links, and academic marks (`detail` in `education`) if you decide to show them.

## Push to GitHub
```
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/shivanireddy1336/<repo>.git
git push -u origin main
```

## Deploy
**Vercel:** vercel.com > Add New Project > import the repo. Framework: Vite. Build `npm run build`, output `dist`.
**Netlify:** Add new site > Import from Git. Build `npm run build`, publish `dist`.
Every `git push` redeploys automatically.
