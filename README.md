# EdgeStrides Web Design Learning & Teaching Platform

Welcome to the **EdgeStrides Web Design Training Hub**, a premium, interactive Single Page Application (SPA) designed to host the 6-week intensive HTML5 & CSS3 curriculum, guided practical exercises, and graduation capstone projects.

This platform acts as a digital textbook, code presentation board, and live code sandbox for instructors and students alike.

---

## ⚡ Key Features

1. **Curriculum Course manual:** Navigate through all 12 sessions spanning HTML blueprints, image pathings, form validations, CSS box models, Google typography, flex alignments, mobile-first responsiveness, and accessibility validations.
2. **Step-by-Step Lab Solutions:** Explore W3C-conforming, fully separated step-by-step lab code solutions (Lab A, Lab B, Lab C) for each session.
3. **Live Sandbox Code Playground:** Write custom HTML/CSS layouts inside an interactive editor and preview the visual output rendering in real-time inside a sandboxed browser iframe.
4. **Automated Companion Inliner:** Solution pages and capstone files simulate relative asset routes by automatically parsing and inlining CSS rules (e.g. `css/global.css`) directly into preview frames.
5. **Capstone Portal:** Walk through the 5-page template directories for both graduating capstone tracks (Personal Portfolio and Sweet Delights Bakery). Load any file into the sandbox editor with one click.
6. **W3C & Accessibility Helper:** Check validation guidelines, color contrasts, focus selectors, and label connections before launching.

---

## 🛠️ Technology Stack

* **Core Framework:** React 19 + Vite (Single Page Architecture)
* **Styling Engine:** Custom global styling rules built using **Vanilla CSS only** to match core program layouts.
* **Themes:** Cyberpunk-inspired dark-mode theme featuring deep-navy radial gradients, card blur shadows, and glowing accent borders.

---

## 🚀 Running Locally

Follow these commands to configure the local workspace environment:

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Local Development Server
```bash
npm run dev
```
*Note: Vite runs the server locally at `http://localhost:5175/`.*

### 3. Compile Production Bundle
```bash
npm run build
```
*The optimized production files will generate inside the `dist/` folder in under 110ms.*

---

## 📦 Deploying to GitHub

To push this local repository to your GitHub account:

### 1. Create a Repository
Go to your GitHub account and create a new public or private repository named `web-design-platform`. **Do not check** "Initialize this repository with a README" (as we have already created one).

### 2. Add Remote URL & Push
Open your terminal in this directory and execute the following commands (replace `<username>` with your GitHub profile handle):

```bash
# Add the remote repository address
git remote add origin https://github.com/<username>/web-design-platform.git

# Set local main branch and push
git branch -M main
git push -u origin main
```
