# Md Rifat Munshi – Developer Portfolio

A hand-built, four-page portfolio (HTML, CSS, JavaScript, jQuery, Ajax).

## Pages
- `index.html` – Home: intro, terminal card, stats, what I build, 3 featured projects
- `about.html` – About: bio, education table, tech-stack table, journey (ordered list), achievements
- `projects.html` – Projects: 8 cards loaded from `data/projects.json` with Ajax, filter, summary table
- `contact.html` – Contact: details, copy-email button, validated contact form

## Run it
The project cards use Ajax, which browsers block on pages opened straight from disk.
Use VS Code's **Live Server** extension (right-click `index.html` → Open with Live Server),
or run `python -m http.server 8000` in this folder and open http://localhost:8000.

## Before you submit – replace these
- Photo: `images/avatar.jpg` (replace the file to change it)
- HSC / SSC rows in `about.html` (marked `[College name]`, `[School name]`, `[Year]`, `GPA`)
- Phone number in `contact.html`
- Email `rifat.munshi@example.com` (contact.html and the footer of every page)
- GitHub / LinkedIn links in the footer of every page and in `data/projects.json` (`repo`)
- CGPA, achievements and projects if they don't match your own
