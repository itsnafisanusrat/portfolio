# Nafisa Nusrat - Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. This is a fully customizable template designed to showcase your professional work and skills.

## Features

- **Responsive Design**: Looks great on all devices (desktop, tablet, mobile)
- **Modern UI**: Clean, professional design with smooth animations
- **Navigation**: Sticky navigation bar with smooth scrolling
- **Hero Section**: Eye-catching introduction with call-to-action buttons
- **About Section**: Professional introduction and personal information
- **Skills Section**: Display technical skills, tools, and soft skills
- **Experience Section**: Timeline view of professional experience
- **Projects Section**: Showcase featured projects with descriptions
- **Contact Section**: Contact form and multiple contact options
- **Social Links**: Links to social media profiles
- **Mobile Friendly**: Hamburger menu for mobile devices

## File Structure

```
portfolio website/
├── index.html       # Main HTML file
├── styles.css      # Stylesheet
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## How to Use

### 1. Open the Website
Simply open `index.html` in your web browser to view the portfolio.

### 2. Customize Your Information

Edit the following sections in `index.html`:

#### Hero Section
```html
<h1 class="hero-title">Hi, I'm Nafisa Nusrat</h1>
<p class="hero-subtitle">Professional & Creative Developer</p>
<p class="hero-description">Crafting elegant solutions to complex problems</p>
```

#### About Section
Update the "About Me" text and personal information:
```html
<p>I'm a dedicated professional with a passion...</p>
.about-info with Location, Email, and Availability
```

#### Skills Section
Update technical skills, tools, and soft skills:
```html
<span class="skill-badge">HTML5</span>
<span class="skill-badge">CSS3</span>
<!-- Add more skills as needed -->
```

#### Experience Section
Modify the timeline items with your work experience:
```html
<h3>Senior Developer</h3>
<p class="timeline-company">Tech Company Inc.</p>
<p class="timeline-date">2022 - Present</p>
<p class="timeline-description">Led development of full-stack web applications...</p>
```

#### Projects Section
Update the project cards with your portfolio projects:
```html
<h3>E-Commerce Platform</h3>
<p>A full-featured e-commerce solution...</p>
<span class="tag">React</span>
```

#### Contact Section
Update your contact information:
```html
<a href="mailto:nafisanusrat@email.com">nafisanusrat@email.com</a>
<a href="tel:+880xxxxxxxxxx">+880 XXX XXX XXXX</a>
```

#### Social Links
Update your social media URLs:
```html
<a href="#" class="social-link" title="GitHub"><i class="fab fa-github"></i></a>
<a href="#" class="social-link" title="LinkedIn"><i class="fab fa-linkedin"></i></a>
```

### 3. Customize Styling

Colors can be easily customized in `styles.css`:

```css
:root {
    --primary-color: #667eea;      /* Change primary color */
    --secondary-color: #764ba2;    /* Change secondary color */
    --accent-color: #f093fb;       /* Change accent color */
    --text-color: #2d3436;         /* Change text color */
    --light-bg: #f8f9fa;           /* Change light background */
}
```

### 4. Add Your Avatar/Images

Replace placeholder elements with your images:

- **Hero Avatar**: Update `.avatar-placeholder` div
- **About Image**: Update `.image-placeholder` div
- **Project Images**: Customize `.project-image` divs

You can replace the Font Awesome icons with actual images:
```html
<div class="avatar-placeholder">
    <img src="your-image.jpg" alt="Your Name">
</div>
```

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Dependencies

The website uses Font Awesome icons for visual elements. These are loaded via CDN:
```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
```

## JavaScript Features

The `script.js` file includes:

- **Mobile Menu Toggle**: Hamburger menu for mobile devices
- **Smooth Scrolling**: Smooth navigation between sections
- **Active Link Highlighting**: Shows which section is currently being viewed
- **Form Handling**: Basic contact form validation
- **Scroll Animations**: Elements animate in when scrolled into view
- **Navbar Effects**: Navbar shadow changes on scroll

## Customization Tips

1. **Change Colors**: Modify the CSS variables in `:root`
2. **Update Fonts**: Add custom fonts from Google Fonts
3. **Add Images**: Replace placeholder icons with real images
4. **Modify Content**: Edit text in HTML sections
5. **Add More Sections**: Duplicate existing sections and modify content
6. **Change Logo**: Update the `nav-brand` text

## Deploying Your Portfolio

### Using GitHub Pages (Free)

1. Create a GitHub repository named `portfolio`
2. Upload all files to the repository
3. Go to Settings → Pages
4. Select "Deploy from a branch" and choose `main` branch
5. Your site will be live at `https://yourusername.github.io/portfolio`

### Using Netlify (Free)

1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your folder
3. Your site will be live immediately

### Using Traditional Hosting

1. Upload files via FTP to your hosting provider
2. Make sure `index.html` is in the root directory
3. Access your site via your domain

## Maintenance

- Update experience regularly as you progress in your career
- Add new projects to the portfolio
- Keep skills section current with your latest technologies
- Check links regularly to ensure they work

## License

This template is free to use and modify for personal and commercial purposes.

## Support

For issues or questions, refer to the inline comments in the code or customize the template as needed.

---

**Last Updated**: February 15, 2026

**Created by**: GitHub Copilot
