# V. Moulika: Portfolio (React + Vite)
## Live portfolio
[View my portfolio](https://moulika-portfolio.netlify.app)
## Run on Windows
0. Install Node.js LTS from https://nodejs.org, then restart VS Code.
1. Right-click the ZIP and choose Extract All.
2. In VS Code: File > Open Folder > `moulika-portfolio` (the folder with `package.json`).
3. Open Terminal > New Terminal.
4. `npm install`
5. `npm run dev`
6. Open the local URL shown (usually http://localhost:5173).

If PowerShell says "running scripts is disabled", choose Command Prompt from the terminal dropdown.

## Build
`npm run build` creates the `dist` folder. `npm run preview` shows it locally.

## Deploy (GitHub + Netlify)
1. Create an empty repository on GitHub named `portfolio`.
2. In the terminal:
       git init
       git add .
       git commit -m "My portfolio"
       git branch -M main
       git remote add origin https://github.com/moulika540-vinoth/portfolio.git
       git push -u origin main
3. On https://app.netlify.com choose Add new project > Import an existing project > GitHub > `portfolio`.
4. Build command `npm run build`, publish directory `dist`, then Deploy.
5. In the Netlify project, open Forms, enable form detection, then redeploy. Messages appear under Forms.
6. Send yourself a test message. Set an email notification if you want alerts.

The form shows an error on your laptop. That is expected: it only works on Netlify.

## Updating
- Photo: replace `public/profile.jpg` (same name).
- Resume: replace `public/resume.pdf`. Anyone can download it, so remove private details first.
- Projects, skills, contact, text: edit `src/data.js`.
- Certificates: put files in `public/assets/`, then add to `certificates` in `src/data.js`:
  `{ title: 'Name', detail: 'Issuer, 2026', link: '/assets/file.pdf' }`
- Internship: add to `internships` the same way.
- The contact email is all in `data.js`; page title and description are in `index.html`.
