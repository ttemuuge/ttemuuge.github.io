TEMUUGE TELUUN PORTFOLIO
========================

FILES
  index.html        Sheet 1: intro, work list, PC business, ehly.mn, about, contact
  uv-cabinet.html   Sheet 2: the D&E project write-up
  styles.css        All styling (colors are at the top)
  images/           Photos
  fonts/            Self-hosted fonts (Fira Sans + Latin Modern Mono) and their licenses

1. FILL IN YOUR TEXT
  Every placeholder is in [square brackets]. Search each HTML file for "[" to find them all.
  Open the .html files in any text editor (VS Code, or TextEdit in plain-text mode) and
  replace the bracketed text. Don't delete the tags around it.

2. ADD YOUR PHOTOS
  Overwrite these files with your own photos, keeping the SAME file names:
    images/headshot.jpg       (portrait)
    images/pc-build-1.jpg, pc-build-2.jpg, pc-build-3.jpg
    images/concept-1.jpg, concept-2.jpg, concept-3.jpg   (low-res prototypes)
    images/ehly-screenshot.jpg
  Shrink phone photos first or the site gets slow. On a Mac, in Terminal:
    cd path/to/site/images
    sips -Z 1600 headshot.jpg pc-build-*.jpg concept-*.jpg ehly-screenshot.jpg
  For a resume link, drop resume.pdf into the main folder (next to index.html).

3. PUT IT ONLINE (GitHub Pages, free)
  a. Make a GitHub account at github.com. Your username becomes your URL.
  b. New repository. Name it exactly:  yourusername.github.io   Set it to Public.
  c. "uploading an existing file" -> drag in EVERYTHING inside this folder
     (index.html must be at the top level, not inside a subfolder). Commit.
  d. Settings -> Pages -> Source: "Deploy from a branch", Branch: main, folder: / (root). Save.
  e. After a minute or two it's live at  https://yourusername.github.io
  To update later: open the file on GitHub, click the pencil icon, edit, commit.

  Faster alternative: go to app.netlify.com/drop and drag this whole folder onto the page.

4. WHEN EHLY.MN IS BACK UP
  In index.html, find the comment above "Offline while I rebuild it" and follow it.
