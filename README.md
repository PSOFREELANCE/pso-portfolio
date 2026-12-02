# PSO FREELANCE — Personal Portfolio Website

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![【entity-GitHub¦canonical_name=GitHub】 Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![License MIT](https://img.shields.io/badge/License-MIT-green.svg)

Personal portfolio website of **Pardeep Singh — PSO FREELANCE**.

Pure **HTML5 + CSS3 + Vanilla JavaScript** — no frameworks, no build tools, nothing to install. Same design, same features, 100% verified working in the browser.

## Live Demo

- **【entity-GitHub¦canonical_name=GitHub】 Pages:** https://psofreelance.github.io/pso-portfolio/
- **Vercel:** https://pso-portfolio-vivid.vercel.app

> After your Vercel deploy, replace the Vercel link above with your real Vercel URL.

## Features

- **Hero** with typewriter code card, tech marquee, stats (8+ years since 2018)
- **6 Services** – Web Development, UI/UX, E-commerce, SEO, Maintenance & more
- **3 Pricing Plans** – Clear, transparent packages
- **6 Projects** with case-study modals
- **About** with animated skill bars + timeline
- **Testimonials** from clients
- **Contact Form** – Full client details sent to both WhatsApp & Email
- **Real Live Clock** in contact section + footer (visitor's own timezone, ticks every second)
- **Indian Flag + Proudly Made in India** in footer, floating WhatsApp button
- **Fully Responsive** with mobile menu – tested at 390px and 1440px, no overflow

## Tech Stack

| Tech | Use |
| --- | --- |
| HTML5 | Full page structure in `index.html` |
| CSS3 | Theme, animations, responsive design in `styles.css` |
| Vanilla JavaScript | All interactivity in `script.js` |

No React, no Next.js, no Tailwind, no npm.

## Project Structure
pso-portfolio/
├── index.html   # Full page structure
├── styles.css   # Theme + animations + responsive
├── script.js    # All interactivity + SITE config
└── README.md    # This file


## Run Locally

No install needed:

cd pso-portfolio
python3 -m http.server 8000


Then open in browser: `http://localhost:8000`

Or double-click `index.html` to open directly.

## How to Edit Your Details

Everything is in one place – top of `script.js` in the `SITE` config object:
const SITE = {
  whatsapp: "+91 79887 17234",
  email: "psofreelance2019@gmail.com"
}

Change WhatsApp, email, links, services, projects there – no need to touch HTML.

## Deployment

### GitHub Pages (Free)

1. Push to GitHub repo `PSOFREELANCE/pso-portfolio`
2. GitHub > Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save
3. Live in ~1 minute at `https://psofreelance.github.io/pso-portfolio/`

### Vercel (Free)

1. Go to `vercel.com/new` > Import `PSOFREELANCE/pso-portfolio`
2. Framework Preset: `Other`
3. Build Command: empty
4. Output Directory: `./`
5. Click Deploy

Every `git push` auto-redeploys on both GitHub Pages and Vercel.

## Contact

- **WhatsApp:** +91 79887 17234
- **Email:** psofreelance2019@gmail.com
- **GitHub:** https://github.com/PSOFREELANCE

## Credits

Developed & Designed by **PARDEEP SINGH, DEEPAK KUMAR & PSOFREELANCE TEAM**

## License

MIT License – Free to use, share and modify with credit.