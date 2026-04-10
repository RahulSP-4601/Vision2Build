# Vision2Build - Premium 3D Website

A stunning, conversion-focused website for Vision2Build - helping businesses turn their vision into high-converting websites.

## 🚀 Features

- **3D Hero Section** with Three.js animations
- **Smooth Framer Motion** animations throughout
- **Fully Responsive** design for all devices
- **Dark Theme** with premium gradients
- **WhatsApp Integration** for instant contact
- **Contact Form** with validation
- **Portfolio Gallery** with hover effects
- **Modern Tech Stack**: Next.js 15, React, Tailwind CSS, Three.js

## 📦 Installation

1. **Clone or navigate to the project directory:**
```bash
cd vision2build
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run dev
```

4. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **3D Graphics**: Three.js with @react-three/fiber and @react-three/drei
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## 📁 Project Structure

```
vision2build/
├── app/
│   ├── layout.tsx          # Root layout with Navbar, Footer
│   ├── page.tsx            # Home page with all sections
│   └── globals.css         # Global styles and Tailwind imports
├── components/
│   ├── sections/
│   │   ├── HeroSection.tsx          # 3D Hero with CTA
│   │   ├── ServicesSection.tsx      # Services grid
│   │   ├── PortfolioSection.tsx     # Portfolio gallery
│   │   ├── WhyChooseUsSection.tsx   # Benefits & stats
│   │   ├── TestimonialsSection.tsx  # Client testimonials
│   │   └── ContactSection.tsx       # Contact form
│   └── ui/
│       ├── Navbar.tsx               # Sticky navigation
│       ├── Footer.tsx               # Footer with links
│       ├── Hero3DBackground.tsx     # Three.js 3D scene
│       └── WhatsAppButton.tsx       # Floating WhatsApp button
├── public/                  # Static assets
├── next.config.ts          # Next.js configuration
└── package.json            # Dependencies

```

## 🎨 Customization

### Update Business Information

1. **Contact Details** - Edit [ContactSection.tsx](components/sections/ContactSection.tsx):
   - Email, phone, location

2. **WhatsApp Number** - Edit [WhatsAppButton.tsx](components/ui/WhatsAppButton.tsx):
   - Update `phoneNumber` variable

3. **Social Links** - Edit [Footer.tsx](components/ui/Footer.tsx):
   - Update social media URLs

### Update Content

- **Hero Section**: Edit taglines in [HeroSection.tsx](components/sections/HeroSection.tsx)
- **Services**: Modify services array in [ServicesSection.tsx](components/sections/ServicesSection.tsx)
- **Portfolio**: Update projects in [PortfolioSection.tsx](components/sections/PortfolioSection.tsx)
- **Testimonials**: Edit testimonials array in [TestimonialsSection.tsx](components/sections/TestimonialsSection.tsx)

### Customize Colors

Update gradients in [globals.css](app/globals.css) or component files:
- Primary: `blue-500` (#3b82f6)
- Secondary: `purple-600` (#9333ea)

## 🚀 Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📱 Responsive Design

The website is fully responsive and optimized for:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Laptops (1024px+)
- 🖥️ Desktops (1280px+)

## ⚡ Performance Optimizations

- ✅ 3D background lazy-loaded with Suspense
- ✅ Images optimized with Next.js Image component
- ✅ Smooth scroll behavior
- ✅ Framer Motion animations optimized
- ✅ Code splitting with Next.js App Router

## 📞 Support

For any questions or customization requests:
- Email: hello@vision2build.com
- WhatsApp: +91 98765 43210

## 📄 License

© 2026 Vision2Build. All rights reserved.

---

Built with ❤️ using Next.js, React, and Three.js
