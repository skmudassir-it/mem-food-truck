# Mem Food Truck — Deployment Guide

## Git & GitHub

### 1. Initialize Git (already done by create-next-app)
```bash
cd /home/shaik/mem-food-truck
git status
```

### 2. Create .gitignore (update if needed)
Already configured. Verify:
```bash
cat .gitignore
```

### 3. Stage and commit
```bash
git add .
git commit -m "Initial commit: Mem Food Truck — cinematic Next.js site

- Next.js 16 with App Router, TypeScript, Tailwind CSS
- shadcn/ui components (Button, Card, Sheet)
- Cinematic dark theme with warm amber/gold palette
- Responsive sections: Hero, Combos, Menu, About, Contact
- Intersection Observer fade-in animations
- Scroll-aware transparent → solid navbar
- Mobile-first with Sheet navigation drawer
- 9 generated cinematic food photography images"
```

### 4. Create GitHub repo and push

**If you have the `gh` CLI:**
```bash
gh repo create mem-food-truck --public --source=. --push
```

**Manually:**
1. Go to https://github.com/new
2. Name it `mem-food-truck`
3. Don't initialize with README (we have our own)
4. Then push:
```bash
git remote add origin https://github.com/YOUR_USERNAME/mem-food-truck.git
git branch -M main
git push -u origin main
```

---

## Vercel Deployment

### Quick Deploy (Recommended)
```bash
npx vercel --prod
```
Follow the prompts:
- Set up and deploy: `Y`
- Which scope: select your account
- Link to existing project: `N`
- Project name: `mem-food-truck`
- Directory: `.` (root)
- Override settings: `N`

### Or via Vercel Dashboard
1. Go to https://vercel.com/new
2. Import `mem-food-truck` from GitHub
3. Framework: Next.js (auto-detected)
4. Build command: `next build` (default)
5. Output directory: `.next` (default)
6. Deploy!

### Environment Variables
None required — this is a static site.

### Custom Domain (Optional)
1. In Vercel dashboard → Project → Settings → Domains
2. Add `memfoodtruck.com` or similar
3. Configure DNS with your domain provider

---

## Post-Deployment Checklist

- [ ] All sections render correctly (Hero, Combos, Menu, About, Contact)
- [ ] Phone links work: `tel:9011234567`
- [ ] Mobile menu opens/closes
- [ ] Navbar transparent → solid on scroll
- [ ] Combo cards fade in on scroll
- [ ] Images load (fallback to gradient if missing)
- [ ] "MEM" gold gradient text renders

---

## Adding the Hero Video (After Deployment)

1. Generate video using the instructions in `IMAGE-GENERATION-GUIDE.md`
2. Place `hero-loop.mp4` in `public/videos/`
3. Redeploy:
```bash
git add public/videos/hero-loop.mp4
git commit -m "Add hero video loop"
git push
# Vercel auto-deploys on push
```

---

## Project Structure
```
mem-food-truck/
├── app/
│   ├── components/
│   │   ├── Navbar.tsx        # Fixed nav with mobile sheet
│   │   ├── HeroSection.tsx   # Full-screen video hero
│   │   ├── ComboSection.tsx  # Combo cards grid
│   │   ├── MenuSection.tsx   # Filterable menu
│   │   ├── AboutSection.tsx  # Story + location + hours
│   │   ├── ContactSection.tsx # Big phone CTA
│   │   └── Footer.tsx
│   ├── globals.css           # Cinematic dark theme
│   ├── layout.tsx
│   └── page.tsx
├── components/ui/            # shadcn/ui primitives
│   ├── button.tsx
│   ├── card.tsx
│   └── sheet.tsx
├── lib/
│   ├── menu-data.ts          # All menu items & combos
│   └── utils.ts
├── public/
│   ├── images/               # Generated food photos
│   └── videos/               # Hero video loop (add here)
├── IMAGE-GENERATION-GUIDE.md
└── DEPLOYMENT.md             # This file
```
