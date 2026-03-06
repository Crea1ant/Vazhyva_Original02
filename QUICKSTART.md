# ⚡ Quick Start - Важива SMP

Get your Minecraft server website running in 5 minutes!

## 🚀 Super Fast Setup

### 1. Install Node.js
Download from [nodejs.org](https://nodejs.org/) (version 18 or higher)

### 2. Open Terminal & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 3. Open Browser
Go to: **http://localhost:3000**

That's it! Your website is running! 🎉

## 📝 Essential Customizations

### Update Your Links (2 minutes)

Edit `.env.local` (create it from `.env.example`):
```env
NEXT_PUBLIC_TELEGRAM_URL=https://t.me/YOUR_GROUP
NEXT_PUBLIC_YOUTUBE_URL=https://youtube.com/@YOUR_CHANNEL
```

### Add Your Server Data (5 minutes)

Edit `src/app/page.tsx` - find the `seasons` array and update:

```typescript
const seasons = [
  {
    id: 1,
    title: "Season 1: Your Title",
    description: "Your description here...",
    images: [
      {
        url: "YOUR_IMAGE_URL",
        creator: "YOUR_USERNAME",
      },
    ],
  },
];
```

## 🌐 Deploy to Internet (Free!)

### Vercel (Easiest - 3 minutes)

1. Create account at [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import from GitHub
4. Click "Deploy"

Done! Your site is live! 🚀

## 📚 Full Documentation

- **Complete Setup**: [SETUP.md](./SETUP.md)
- **Deployment Guide**: [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Development**: [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Features**: [README.md](./README.md)

## 🆘 Problems?

**Website won't start?**
```bash
npm run clean
npm install
npm run dev
```

**Port already in use?**
```bash
npm run dev -- -p 3001
```

**Still stuck?**
Check [SETUP.md](./SETUP.md) for detailed troubleshooting.

---

**That's all you need to get started! Happy building! ⛏️**
