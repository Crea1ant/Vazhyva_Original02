# Complete Setup Guide - Важива SMP

Step-by-step guide to get your Minecraft SMP website up and running.

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js 18.x or higher** - [Download here](https://nodejs.org/)
- **Git** - [Download here](https://git-scm.com/)
- **Code editor** - VS Code recommended
- **Terminal/Command Line** access

Check your versions:
```bash
node --version  # Should be v18+
npm --version   # Should be v9+
git --version
```

## 🚀 Installation Steps

### Step 1: Clone or Download

**Option A: Clone with Git**
```bash
git clone https://github.com/yourusername/vazhyva-smp.git
cd vazhyva-smp
```

**Option B: Download ZIP**
1. Download the project ZIP
2. Extract to your desired location
3. Open terminal in the project folder

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages (may take 2-5 minutes).

### Step 3: Environment Setup

1. **Copy the example environment file:**
   ```bash
   cp .env.example .env.local
   ```

2. **Edit `.env.local` with your details:**
   ```env
   NEXT_PUBLIC_TELEGRAM_URL=https://t.me/your_bot_or_group
   NEXT_PUBLIC_YOUTUBE_URL=https://youtube.com/@your_channel
   ```

### Step 4: Run Development Server

```bash
npm run dev
```

Open your browser to [http://localhost:3000](http://localhost:3000)

You should see the Важива SMP website! 🎉

## 🎨 Customization

### Update Server Logo

Replace the logo in the code by updating the import path in:
- `/src/components/Header.tsx`
- `/src/components/SplashScreen.tsx`

### Change Color Scheme

Edit `/src/styles/theme.css` to customize colors.

Current theme:
- Background: `#2a1810` (dark brown)
- Primary: `#fbbf24` (yellow)
- Text: `#fde047` (light yellow)

### Add Your Seasons

Edit `/src/app/page.tsx` and modify the `seasons` array:

```typescript
const seasons = [
  {
    id: 1,
    title: "Сезон 1: Ваша Назва",
    description: "Ваш опис...",
    images: [
      {
        url: "https://your-image-url.com/image.jpg",
        creator: "PlayerUsername",
      },
    ],
  },
  // Add more seasons...
];
```

### Update Telegram Link

In `/src/lib/constants.ts`, update:
```typescript
export const TELEGRAM_URL = "https://t.me/your_actual_group";
```

Or use the environment variable in `.env.local`.

## 📁 Project Structure Explained

```
vazhyva-smp/
│
├── src/
│   ├── app/                    # Pages and routing
│   │   ├── layout.tsx          # Main layout with metadata
│   │   ├── page.tsx            # Home page
│   │   ├── upload/page.tsx     # Upload page
│   │   ├── not-found.tsx       # 404 page
│   │   └── api/                # API routes
│   │
│   ├── components/             # Reusable components
│   │   ├── ApplicationButton   # Telegram button
│   │   ├── Gallery            # Season gallery
│   │   ├── Header             # Navigation header
│   │   ├── HeroSection        # Landing section
│   │   ├── ImageModal         # Image viewer
│   │   ├── PostCard           # Image card
│   │   ├── SeasonSection      # Season accordion
│   │   ├── SplashScreen       # Intro animation
│   │   └── UploadForm         # Upload form
│   │
│   ├── lib/                    # Utilities
│   │   ├── constants.ts        # App constants
│   │   └── utils.ts            # Helper functions
│   │
│   ├── types/                  # TypeScript types
│   │   └── index.ts
│   │
│   └── styles/                 # Global styles
│       ├── fonts.css           # Minecraft fonts
│       ├── index.css           # Main styles
│       ├── tailwind.css        # Tailwind config
│       └── theme.css           # Theme variables
│
├── public/                     # Static files
│   └── robots.txt
│
├── .env.example               # Environment template
├── .gitignore                 # Git ignore rules
├── next.config.mjs            # Next.js config
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── README.md                  # Project overview
├── SETUP.md                   # This file
├── DEPLOYMENT.md              # Deployment guide
└── CONTRIBUTING.md            # Contribution guide
```

## 🔧 Common Tasks

### Add a New Page

1. Create folder: `/src/app/your-page/`
2. Create file: `/src/app/your-page/page.tsx`
3. Add your component:
```typescript
export default function YourPage() {
  return <div>Your content</div>;
}
```
4. Access at: `http://localhost:3000/your-page`

### Add a New Component

1. Create file: `/src/components/YourComponent.tsx`
2. Write component:
```typescript
"use client";

export default function YourComponent() {
  return <div>Component content</div>;
}
```
3. Import where needed:
```typescript
import YourComponent from "@/components/YourComponent";
```

### Update Fonts

Fonts are loaded from CDN in `/src/styles/fonts.css`.
To use custom fonts:
1. Add font files to `/public/fonts/`
2. Update `@font-face` in `fonts.css`

### Modify Animations

All animations use Motion library. Example:
```typescript
import { motion } from "motion/react";

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

## 🐛 Troubleshooting

### Port 3000 Already in Use

```bash
# Use a different port
npm run dev -- -p 3001
```

### Module Not Found Errors

```bash
# Clean install
npm run clean
npm install
```

### TypeScript Errors

```bash
# Check for errors
npm run type-check
```

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

### Image Not Loading

1. Check URL is accessible
2. Verify `next.config.mjs` includes the domain
3. Check browser console for errors

## 📦 Build for Production

```bash
# Create production build
npm run build

# Test production build locally
npm start
```

## 🌐 Deploy to Vercel

1. **Create GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/username/repo.git
   git push -u origin main
   ```

2. **Deploy**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure environment variables
   - Deploy!

Detailed deployment instructions: [DEPLOYMENT.md](./DEPLOYMENT.md)

## 🎯 Next Steps

After basic setup, consider:

1. **Add Real Backend**
   - Supabase for database
   - Cloudinary for image uploads
   - Authentication system

2. **Enhance Features**
   - Comments system
   - User profiles
   - Admin dashboard
   - Search and filters

3. **Optimize Performance**
   - Add caching
   - Optimize images
   - Enable analytics

4. **SEO**
   - Add meta descriptions
   - Create sitemap
   - Submit to search engines

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Tutorial](https://react.dev/learn)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Motion Documentation](https://motion.dev)

## 💡 Tips

1. **Use VS Code Extensions:**
   - ES7+ React/Redux snippets
   - Tailwind CSS IntelliSense
   - Prettier
   - ESLint

2. **Hot Reload:**
   - Changes auto-refresh in dev mode
   - Save files to see updates instantly

3. **Console Logging:**
   ```typescript
   console.log("Debug:", yourVariable);
   ```

4. **Component Organization:**
   - One component per file
   - Name file same as component
   - Group related components in folders

## ❓ Getting Help

**Documentation:**
- [README.md](./README.md) - Project overview
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment guide
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Development guide

**Issues:**
- Check existing GitHub issues
- Create new issue with details
- Include error messages and screenshots

**Community:**
- Join Discord/Telegram
- Ask in GitHub Discussions
- Check Stack Overflow

## ✅ Setup Checklist

- [ ] Node.js 18+ installed
- [ ] Project downloaded/cloned
- [ ] Dependencies installed (`npm install`)
- [ ] Environment variables configured
- [ ] Dev server running (`npm run dev`)
- [ ] Website loads at localhost:3000
- [ ] Logo updated (if needed)
- [ ] Telegram link updated
- [ ] Seasons data customized
- [ ] Tested on mobile view
- [ ] Ready to customize further!

## 🎉 You're Ready!

Your Важива SMP website is now set up and running. Start customizing and building your Minecraft community site!

For deployment to production, see [DEPLOYMENT.md](./DEPLOYMENT.md).

**Happy building! ⛏️🎮**
