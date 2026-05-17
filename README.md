# Shira Katsman - Violin & Viola Lessons Website

A modern, responsive Next.js website for private violin and viola lessons.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm (or yarn)
- A Vercel account (free at [vercel.com](https://vercel.com))

### Local Development

1. Clone this repository:
```bash
git clone https://github.com/yehudakatsman5-ctrl/shira-violin-lessons.git
cd shira-violin-lessons
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Vercel auto-detects Next.js configuration
5. Click "Deploy"
6. Your site is live! 🎉

## 📝 Customization

### Update Contact Information
Edit `components/Contact.tsx` and replace:
- `shira@example.com` → your email
- `(123) 456-7890` → your phone number
- `Your City, State` → your location

### Update Pricing
Edit `components/Lessons.tsx` and modify the `lessonPlans` array:
```typescript
const lessonPlans = [
  {
    duration: '30 Minutes',
    price: '$35',  // Change this
    // ...
  },
  // ...
]
```

### Update About Section
Edit `components/About.tsx` and replace the bio text with your own story.

### Change Colors
Edit `tailwind.config.js` and modify the colors object:
```javascript
colors: {
  primary: '#8B4789',      // Purple - main color
  secondary: '#D4AF37',    // Gold - accent color
  // ...
}
```

## 🎨 Technology Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Hosting**: Vercel (recommended)

## 📁 Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Navigation.tsx      # Header & navigation
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About Shira
│   ├── Lessons.tsx         # Lesson pricing
│   ├── Contact.tsx         # Contact form
│   └── Footer.tsx          # Footer
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## 🔧 Environment Variables

Create a `.env.local` file if you need environment variables (optional):
```
# Example for form submission service
NEXT_PUBLIC_FORMSPREE_ID=your_id_here
```

## 📧 Form Submission Setup (Optional)

The contact form currently logs to console. To enable email submissions:

### Option 1: Formspree (Recommended)
1. Go to [formspree.io](https://formspree.io)
2. Create account and new form
3. Update `components/Contact.tsx`:
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    body: JSON.stringify(formData),
    headers: { 'Content-Type': 'application/json' },
  })
  setSubmitted(true)
}
```

### Option 2: EmailJS
1. Sign up at [emailjs.com](https://emailjs.com)
2. Follow their Next.js integration guide

## ✨ Features

✅ Fully responsive design (mobile, tablet, desktop)
✅ Fast page loads with Next.js optimization
✅ Beautiful animations and transitions
✅ SEO-friendly
✅ Easy to customize
✅ Dark mode ready
✅ Accessible design

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### Clear cache
```bash
rm -rf .next
npm run dev
```

### Build for production
```bash
npm run build
npm run start
```

## 📄 License

This website is created for Shira Katsman's private use.

## 💡 Need Help?

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)

---

**Happy teaching! 🎻**
