# Mary Grace Acebutse · CV website

Static bilingual (English / Dutch) site. No build step: GitHub Pages can serve it straight from the repository root.

- Text for both languages: `I18N` in `script.js`
- US travel nurse details: `US_DETAILS` at the top of `script.js`
- CV PDFs: `assets/CV_Mary_Grace_Acebutse_EN.pdf` and `_NL.pdf` (the Download CV button picks the one for the current language)
- Regenerate the CVs: `python3 cv-source/make_cv.py`, then print the HTML files it writes to PDF (A4)
