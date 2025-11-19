# 🌟 Modern Portfolio Website

A stunning, responsive single-page portfolio website for software engineers with modern UI/UX design, smooth animations, and interactive features.

![Portfolio Preview](https://img.shields.io/badge/Status-Ready-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 🎨 Design & UI/UX
- **Smooth Gradient Background** - Beautiful purple → blue → cyan gradient with floating shapes
- **Glassmorphism Cards** - Transparent, blurred cards with colorful borders
- **Custom Cursor** - Colorful cursor with trailing effect
- **Dark/Light Mode** - Toggle between themes with smooth transitions
- **Responsive Design** - Looks great on desktop, tablet, and mobile devices

### 🚀 Interactive Features
- **Smooth Animations** - Fade-in, slide-in, and parallax effects
- **Hover Effects** - Interactive micro-animations on all interactive elements
- **3D Tilt Effect** - Cards tilt based on mouse position
- **Scroll Reveal** - Elements animate as you scroll
- **Typing Animation** - Animated text in hero section
- **Filter System** - Filter projects and certificates by category

### 📱 Sections
1. **Home/Hero** - Full-screen introduction with profile and CTA buttons
2. **Certificates** - Showcase professional certifications with filtering
3. **Skills** - Display technical skills categorized by type
4. **Projects** - Portfolio of work with live demos and GitHub links
5. **About** - Personal info, timeline, and interests
6. **Contact** - Working contact form with validation

### ⚡ Performance
- Optimized animations with RequestAnimationFrame
- Debounced scroll events
- Lazy loading with Intersection Observer
- Smooth 60fps performance

## 🚀 Quick Start

### 1. Clone or Download
Download all files to your local machine:
- `index.html`
- `styles.css`
- `script.js`

### 2. Customize Content

#### Update Personal Information (index.html)

**Hero Section (Lines 55-95):**
```html
<h1 class="hero-title">Your Name Here</h1>
<span class="typing-text">Your Title | Your Specialty</span>
<p class="hero-tagline">Your personal tagline here.</p>
```

**Profile Images:**
Replace placeholder image URLs:
```html
<!-- Line 98 & 687 - Replace with your image -->
<img src="your-image.jpg" alt="Your Name">
```

**Certificates Section (Lines 130-220):**
Add/edit certificates:
```html
<div class="certificate-card glass-card" data-category="your-category">
    <div class="cert-icon">
        <i class="fab fa-your-icon"></i>
    </div>
    <h3 class="cert-title">Certificate Name</h3>
    <p class="cert-issuer">Issuing Organization</p>
    <p class="cert-date">Date</p>
    <p class="cert-description">Description here</p>
</div>
```

**Skills Section (Lines 268-380):**
Update skills to match your expertise:
```html
<div class="skill-item">
    <i class="fab fa-icon-name"></i>
    <span>Skill Name</span>
</div>
```

**Projects Section (Lines 409-670):**
Add your projects:
```html
<div class="project-card" data-category="web-app">
    <div class="project-image">
        <img src="project-screenshot.jpg" alt="Project Name">
    </div>
    <div class="project-content">
        <h3 class="project-title">Project Name</h3>
        <p class="project-description">Description</p>
        <div class="project-tech">
            <span class="tech-badge">Tech 1</span>
            <span class="tech-badge">Tech 2</span>
        </div>
        <div class="project-links">
            <a href="demo-url" class="project-btn">Live Demo</a>
            <a href="github-url" class="project-btn">GitHub</a>
        </div>
    </div>
</div>
```

**About Section (Lines 687-780):**
Write your personal story and update timeline:
```html
<p>Your personal introduction here...</p>

<div class="timeline-item">
    <div class="timeline-year">Year</div>
    <h5>Position/Achievement</h5>
    <p>Description</p>
</div>
```

**Contact Section (Lines 807-820):**
Update contact information:
```html
<a href="mailto:your.email@example.com">your.email@example.com</a>
<p>Your City, Country</p>
```

Update social media links (Lines 824-839):
```html
<a href="https://github.com/yourusername" class="social-link">
<a href="https://linkedin.com/in/yourusername" class="social-link">
```

### 3. Customize Colors (styles.css)

Edit CSS variables in `styles.css` (Lines 6-40):
```css
:root {
    --accent-purple: #667eea;    /* Change primary color */
    --accent-pink: #f093fb;      /* Change accent color */
    --accent-blue: #4facfe;      /* Change secondary color */
    --accent-cyan: #00f2fe;      /* Change tertiary color */
}
```

### 4. Add Your CV
Place your CV file in the portfolio folder and update the download link:
```html
<!-- Line 91 in index.html -->
<a href="your-cv.pdf" class="btn btn-secondary" download>
```

### 5. Setup Contact Form Backend (Optional)

The contact form currently simulates submission. To make it functional:

**Option 1: Using FormSpree**
1. Sign up at [formspree.io](https://formspree.io)
2. Get your form endpoint
3. Update `script.js` (around line 400):
```javascript
const response = await fetch('https://formspree.io/f/your-form-id', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, email, message })
});
```

**Option 2: Using Netlify Forms**
1. Add `netlify` attribute to form tag in `index.html`
2. Deploy to Netlify

**Option 3: Custom Backend**
1. Create your own API endpoint
2. Update the fetch URL in `script.js`

## 📂 File Structure

```
portfolio/
│
├── index.html          # Main HTML file
├── styles.css          # All styles and animations
├── script.js           # All JavaScript functionality
├── README.md           # This file
│
└── assets/            # (Create this folder)
    ├── images/        # Your images
    ├── cv.pdf         # Your CV
    └── favicon.ico    # Website icon
```

## 🎨 Customization Tips

### Change Font
Replace Google Fonts link in `index.html` (Line 10):
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;600;700&display=swap" rel="stylesheet">
```

Update CSS (Line 93):
```css
font-family: 'YourFont', sans-serif;
```

### Add More Sections
1. Add new section in `index.html`
2. Add navigation link
3. Style in `styles.css`
4. Add scroll reveal in `script.js`

### Modify Animations
Edit animation durations and effects in `styles.css`:
```css
--transition-fast: 0.2s ease;
--transition-medium: 0.3s ease;
--transition-slow: 0.5s ease;
```

## 🌐 Deployment

### GitHub Pages
1. Create a GitHub repository
2. Upload all files
3. Go to Settings → Pages
4. Select main branch
5. Your site will be at `username.github.io/repository-name`

### Netlify
1. Sign up at [netlify.com](https://netlify.com)
2. Drag and drop your folder
3. Site is live instantly

### Vercel
1. Sign up at [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Deploy with one click

## 🎯 Icon Resources

Icons used from Font Awesome (already included):
- [Font Awesome Icons](https://fontawesome.com/icons)
- [Brand Icons](https://fontawesome.com/search?o=r&m=free&f=brands)

To change icons, find the icon name and replace in HTML:
```html
<i class="fab fa-icon-name"></i>  <!-- Brand icons -->
<i class="fas fa-icon-name"></i>  <!-- Solid icons -->
```

## 📸 Adding Images

### Profile/About Images
1. Add images to `assets/images/` folder
2. Update image paths:
```html
<img src="assets/images/your-photo.jpg" alt="Your Name">
```

### Project Screenshots
1. Take screenshots (1200x800px recommended)
2. Optimize images (use [tinypng.com](https://tinypng.com))
3. Add to `assets/images/projects/`
4. Update image paths in projects section

### Certificate Logos
1. Download organization logos
2. Add to `assets/images/certs/`
3. Update cert-icon to use image instead of icon

## ⚙️ Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## 🐛 Troubleshooting

### Custom cursor not showing
- Check if you're on a touch device (cursor is hidden on mobile)
- Ensure JavaScript is enabled

### Animations not working
- Check browser console for errors
- Ensure all files are in the same directory
- Clear browser cache

### Contact form not submitting
- Setup backend service (see Section 5 above)
- Check browser console for errors

### Images not loading
- Check file paths are correct
- Ensure images are in the correct folder
- Use absolute or relative paths consistently

## 📱 Mobile Optimization

The site is fully responsive. Test on different devices:
- Desktop (1920px and above)
- Laptop (1024px - 1920px)
- Tablet (768px - 1024px)
- Mobile (320px - 768px)

## 🔒 Security Note

If implementing contact form with backend:
- Validate all inputs server-side
- Use CAPTCHA to prevent spam
- Never expose API keys in frontend code
- Use environment variables for sensitive data

## 🎓 Learning Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)
- [Web.dev](https://web.dev/)
- [JavaScript.info](https://javascript.info/)

## 📄 License

This template is free to use for personal and commercial projects.
Attribution is appreciated but not required.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 💬 Support

If you have questions or need help customizing:
1. Check this README thoroughly
2. Search for solutions online
3. Reach out via the contact form

## 🌟 Credits

- **Design**: Modern glassmorphism and gradient trends
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter & Poppins)

---

### 🎉 Quick Checklist Before Going Live

- [ ] Update name and title
- [ ] Replace all placeholder images
- [ ] Add your certificates
- [ ] Update skills section
- [ ] Add your projects with real links
- [ ] Write your about section
- [ ] Update contact information
- [ ] Add social media links
- [ ] Upload your CV
- [ ] Test on multiple devices
- [ ] Setup contact form backend
- [ ] Check all links work
- [ ] Optimize images
- [ ] Test loading speed
- [ ] Add favicon
- [ ] Update meta tags for SEO

---

**Made with ❤️ and lots of ☕**

*Last Updated: November 2024*
