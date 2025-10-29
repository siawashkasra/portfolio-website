# Creative Portfolio Website

A modern, artistic portfolio website built with React, TypeScript, and Framer Motion. Features smooth animations, glassmorphism design, and responsive layout.

## ✨ Features

- **Modern Design**: Glassmorphism effects with gradient backgrounds
- **Smooth Animations**: Powered by Framer Motion for engaging interactions
- **Responsive**: Works perfectly on all devices
- **TypeScript**: Type-safe development experience
- **Fast**: Built with Vite for optimal performance
- **GitHub Pages Ready**: Automated deployment workflow included

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ (recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/[your-username]/portfolio-website.git
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 🎨 Customization

### Personal Information
Update the following files with your information:

- `src/components/Hero.tsx` - Name, title, and social links
- `src/components/About.tsx` - Personal story and journey
- `src/components/Projects.tsx` - Your projects and portfolio items
- `src/components/Skills.tsx` - Your technical skills and expertise
- `src/components/Contact.tsx` - Contact information and social media

### Styling
- `src/App.css` - Global styles and CSS variables
- Component-specific styles are included in each component file

### Images
Replace the placeholder images in the Projects section with your actual project screenshots. You can use services like:
- [Unsplash](https://unsplash.com) for high-quality stock photos
- [Pexels](https://pexels.com) for free stock images
- Your own project screenshots

## 📦 Deployment

### GitHub Pages (Recommended)

1. Update the `homepage` field in `package.json`:
```json
"homepage": "https://[your-username].github.io/portfolio-website"
```

2. Update the `base` field in `vite.config.ts`:
```typescript
base: '/portfolio-website/'
```

3. Push to GitHub and enable GitHub Pages in repository settings

4. The GitHub Actions workflow will automatically deploy your site

### Manual Deployment

```bash
npm run build
npm run deploy
```

### Other Platforms
- **Netlify**: Connect your GitHub repo for automatic deployments
- **Vercel**: Import your GitHub project for instant deployment
- **Surge**: `npm install -g surge && surge dist`

## 🛠️ Built With

- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Vite](https://vitejs.dev/) - Build tool
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [Lucide React](https://lucide.dev/) - Icons
- [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS) - Styling

## 📱 Sections

1. **Hero** - Eye-catching introduction with animated elements
2. **About** - Personal story and what drives you
3. **Projects** - Showcase of your best work
4. **Skills** - Technical expertise with animated progress bars
5. **Contact** - Multiple ways to get in touch

## 🎯 Performance

- Lighthouse Score: 95+ (Performance, Accessibility, Best Practices, SEO)
- Fast loading with code splitting
- Optimized images and assets
- Smooth 60fps animations

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/[your-username]/portfolio-website/issues).

## 💡 Inspiration

This portfolio draws inspiration from modern web design trends including:
- Glassmorphism and neumorphism
- Gradient backgrounds and color schemes
- Micro-interactions and smooth animations
- Clean typography and whitespace

---

**Made with ❤️ and lots of ☕**

*Don't forget to star ⭐ this repo if you found it helpful!*