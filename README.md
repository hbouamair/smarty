# Bachata Portfolio

A modern, animated portfolio website for a professional bachata dancer and teacher, built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🎨 **Modern 2026 Design** - Sleek, contemporary design with a carefully crafted color palette
- ✨ **Smooth Animations** - Framer Motion animations throughout for an engaging user experience
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🎯 **Performance Optimized** - Built with Next.js App Router and React Server Components
- 🔒 **Secure Contact Form** - Form validation with Zod and React Hook Form
- 🎭 **Portfolio Gallery** - Showcase performances and teaching moments
- 🌐 **SEO Optimized** - Proper metadata and semantic HTML

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Form Handling**: React Hook Form + Zod
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with navigation and footer
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Navigation.tsx      # Responsive navigation bar
│   ├── Footer.tsx          # Footer component
│   └── sections/
│       ├── Hero.tsx        # Hero section with animations
│       ├── About.tsx      # About section
│       ├── Services.tsx   # Services/teaching offerings
│       ├── Portfolio.tsx  # Portfolio gallery
│       └── Contact.tsx    # Contact form
└── ...
```

## Customization

### Color Palette

The color palette is defined in `tailwind.config.ts`. The current palette uses:
- **Primary**: Red tones (#ef4444) - represents passion and energy
- **Accent**: Orange tones (#f97316) - adds warmth and vibrancy
- **Dark**: Dark grays (#0d0f11) - modern, elegant background

### Content

Update the content in each section component:
- `components/sections/Hero.tsx` - Hero text and CTA
- `components/sections/About.tsx` - Personal story and features
- `components/sections/Services.tsx` - Service offerings
- `components/sections/Portfolio.tsx` - Portfolio items (replace placeholder images)
- `components/sections/Contact.tsx` - Contact information

### Images

Replace placeholder images in `components/sections/Portfolio.tsx` with your actual portfolio images. Images are loaded from Unsplash as placeholders.

## Contact Form

The contact form includes:
- Client-side validation with Zod
- Error handling
- Success feedback
- Accessible form fields

**Note**: The form currently logs to console. To make it functional, integrate with:
- Email service (e.g., Resend, SendGrid)
- API route in Next.js
- Form submission handler

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy automatically

### Other Platforms

The project is compatible with:
- Netlify
- AWS Amplify
- Any Node.js hosting platform

## Performance

- Uses Next.js Image optimization
- Lazy loading for images
- Code splitting with dynamic imports
- Optimized animations with Framer Motion

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is private and proprietary.

## Support

For questions or issues, please contact the developer.
