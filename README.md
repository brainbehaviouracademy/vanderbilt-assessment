# NICHQ Vanderbilt Assessment Scale — Parent Informant (Digital Form)

An interactive, self-scoring HTML version of the **NICHQ Vanderbilt Assessment Scale — Parent Informant**, used for behavioral/ADHD screening in children and adolescents (ages 6–12).

🔗 **Live demo:** enable GitHub Pages on this repo and it will be served at `https://<your-username>.github.io/<repo-name>/`

## ✨ Features

- All 55 symptom/performance questions from the original AAP/NICHQ form, organized into clearly labeled, color-coded sections:
  - Inattention (Q1–9)
  - Hyperactivity/Impulsivity (Q10–18)
  - Oppositional Defiant Disorder (Q19–26)
  - Conduct Disorder (Q27–40)
  - Anxiety/Depression (Q41–47)
  - Performance (Q48–55)
- Clickable radio-style response selectors (Never / Occasionally / Often / Very Often, and the 5-point performance scale)
- **Live auto-scoring panel** — replicates the "For Office Use Only" calculations from the original paper form (symptom counts, total symptom score, average performance score) and updates in real time as the form is filled in
- Submission validation — flags unanswered questions and scrolls to the first one
- Print-friendly stylesheet (scoring panel hides automatically when printing)
- No build step, no dependencies, no backend — pure HTML/CSS/JS

## 📁 Project structure

```
vanderbilt-assessment/
├── index.html        # Main page markup
├── css/
│   └── styles.css    # All styling
├── js/
│   └── script.js     # Form generation, scoring logic, validation
└── README.md
```

## 🚀 Running locally

No build tools required. Just open `index.html` in a browser, or serve it locally:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Then visit `http://localhost:8000`.

## 🌐 Deploying to GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under "Build and deployment", set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`.
4. Save — your form will be live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

## ⚠️ Disclaimer

This digital form is provided for convenience and educational/coaching use. It is **not a substitute for the medical care and advice of a licensed pediatrician or mental health professional**. Scoring shown here mirrors the original paper form's office-use calculations but should always be reviewed by a qualified clinician.

Adapted from the Vanderbilt Rating Scales developed by Mark L. Wolraich, MD.
Copyright © 2002 American Academy of Pediatrics and National Initiative for Children's Healthcare Quality (NICHQ).

## 📄 License

This code (HTML/CSS/JS implementation) is provided as-is for personal/educational use. The underlying questionnaire content is copyrighted by the American Academy of Pediatrics and NICHQ — verify permitted use before public or commercial deployment.
