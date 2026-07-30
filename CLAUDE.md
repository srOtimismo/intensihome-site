# CLAUDE.md — INTENSIHOME Site Developer & Claude Code Guide

Welcome! This repository contains the complete, 100% editable static website for **INTENSIHOME — Atenção Domiciliar (Home Care)**.

---

## 🚀 Quick Overview

- **Stack**: HTML5, Vanilla JavaScript (ES6+), Compiled Tailwind CSS v4.
- **Build Step**: **None required**. It is a pure static web application.
- **Local Dev Server**:
  ```bash
  python3 -m http.server 8080
  ```
  Then open `http://localhost:8080` in your browser.

---

## 📁 Repository Structure

```
.
├── index.html            # Main site HTML file (fully formatted, accessible, SEO-ready)
├── assets/
│   ├── css/
│   │   └── index.css     # Compiled Tailwind CSS + custom design rules
│   ├── js/
│   │   └── main.js       # Mobile menu, ScrollSpy, scroll reveal & statistics counters
│   └── images/           # Web optimized image assets
│       ├── hero-homecare_918aec9c.png
│       ├── equipe-multidisciplinar_55a92583.png
│       ├── ambulancia-frota_c42b6491.png
│       ├── atendimento-domiciliar_ec6a97a5.png
│       └── intensihome-logo-icon_662b622c.png
├── CLAUDE.md             # Instructions for Claude Code AI agent
└── README.md             # General project documentation
```

---

## 🎨 Design System & Color Tokens

All design tokens are available as utility classes in `assets/css/index.css`:

- **Petrol** (`#0b1f1c` / `#14424d`): `bg-petrol`, `text-petrol` — Dark teal background for hero overlay, metrics, differentials, and footer.
- **Brand** (`#1f7060`): `bg-brand`, `text-brand` — Primary emerald green brand color.
- **Sage** (`#a9c99a`): `bg-sage`, `text-sage` — Soft light green accent color for badges, active menu items, icons, and counter text.
- **Ember** (`#e8622c`): `bg-ember`, `text-ember` — Vibrant orange action color for CTA buttons and WhatsApp highlights.
- **Graphite** (`#1f2937`): `text-graphite` — Dark neutral text color for main headings.

### Typography
- **Headings** (`font-display`): **Poppins** (`wght@400;500;600;700;800`)
- **Body Text** (`font-sans`): **DM Sans** (`wght@400;500;600;700`)

---

## 🛠️ Editing & Maintenance Guidelines for Claude Code

### 1. Updating Contact Details or WhatsApp Number
To change the commercial contact (currently **Débora Martins** - `(24) 99891-3939`):
- Search and replace `wa.me/5524998913939` across `index.html`.
- Update displayed phone strings `(24) 99891-3939` and the JSON-LD `telephone` field.
- Emails (`comercial@intensihome.com.br`, `atendimento@intensihome.com.br`) live in the footer.

### 2. Adding a New Section
Add a `<section>` block inside `<main>` in `index.html`:
```html
<section class="py-24" id="nova-secao">
  <div class="container">
    <span class="section-label">Rótulo da Seção</span>
    <h2 class="mt-4 font-display text-3xl font-bold text-graphite md:text-4xl">
      Título da Seção <span class="text-brand">em Destaque</span>
    </h2>
    <p class="mt-5 leading-relaxed text-muted-foreground">
      Conteúdo da seção...
    </p>
  </div>
</section>
```
Remember to add a navigation link `<a href="#nova-secao" class="nav-link...">` in the `<header>` and `<footer>`.

### 3. Adding Animation to Elements
Add the `reveal` class to any card or container:
```html
<div class="reveal">
  <!-- Content animates in when scrolled into view -->
</div>
```

### 4. Animated Counters
To add a self-counting metric:
```html
<span data-counter="100" data-suffix="+">0+</span>
```

---

## 🌐 Going Online (Deployment Guide)

### Option 1: Vercel (Recommended)
1. Push repository to GitHub/GitLab.
2. Import project into Vercel.
3. Framework Preset: **Other / Static HTML**. Build Command: *leave empty*, Output Directory: `./`.

### Option 2: Netlify
1. Drag & drop the project folder into Netlify Drop or link Git repo.
2. Publish directory: `./`.

### Option 3: GitHub Pages
1. Push code to GitHub repository.
2. Go to **Settings > Pages**.
3. Source: **Deploy from a branch** -> Branch: `main`, Folder: `/ (root)`.

### Option 4: Traditional Hosting (Hostinger, cPanel, Apache, Nginx, Hostgator)
1. Connect via FTP or cPanel File Manager.
2. Upload `index.html`, `assets/`, and images directly to your `public_html` directory.

---

## ⚡ SEO & Accessibility Verification Checklist

Before publishing updates:
- [x] Canonical meta tags and Open Graph metadata in `<head>`.
- [x] Schema.org `MedicalOrganization` JSON-LD payload verified.
- [x] All images have descriptive `alt` tags.
- [x] External links include `target="_blank"` and `rel="noopener noreferrer"`.
- [x] Mobile menu toggle works via click, Escape key, and outside click.
