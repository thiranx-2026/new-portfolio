# Professional Portfolio Website

A modern, responsive portfolio website with a professional white and green theme. Built with HTML5, CSS3, and JavaScript.

## Features

✨ **Modern Design**
- Clean, professional white and green color scheme
- Smooth animations and transitions
- Fully responsive design (mobile, tablet, desktop)

📱 **Responsive Layout**
- Mobile-first approach
- Hamburger menu for mobile devices
- Optimized for all screen sizes

🎨 **Customizable Content**
- Separate `content.js` file for easy content updates
- No need to modify HTML/CSS to update information
- Structured data for skills, projects, and contact info

⚡ **Interactive Features**
- Smooth scroll navigation
- Active navigation link highlighting
- Contact form validation
- Social media links
- Intersection Observer for smooth animations

## File Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css         # All styling (white & green theme)
├── script.js          # JavaScript functionality
├── content.js         # Portfolio content (EDIT THIS)
└── README.md          # This file
```

## How to Use

### 1. **Update Your Information**

Edit `content.js` to personalize the portfolio with your details:

```javascript
const portfolioContent = {
    hero: {
        name: "Your Name",
        title: "Your Title",
        description: "Your description"
    },
    about: {
        bio: "Your bio...",
        education: "Your education...",
        location: "Your location..."
    },
    // ... and more sections
};
```

### 2. **Customize Skills**

Add your skills in the `skills` array:

```javascript
skills: [
    {
        category: "Frontend",
        items: ["HTML5", "CSS3", "JavaScript", "React"]
    },
    // Add more categories
]
```

### 3. **Add Your Projects**

Update the `projects` array with your actual projects:

```javascript
projects: [
    {
        title: "Project Name",
        description: "Project description",
        technologies: ["Tech1", "Tech2"],
        emoji: "🚀",
        link: "https://your-project-link.com"
    }
]
```

### 4. **Update Contact Information**

Modify the contact section:

```javascript
contact: {
    intro: "Your intro text",
    email: "your.email@example.com",
    phone: "+91-XXXXXXXXXX",
    social: [
        {
            name: "LinkedIn",
            url: "https://linkedin.com/in/yourprofile",
            username: "yourprofile"
        },
        // Add more social links
    ]
}
```

## Sections Overview

### 🏠 Home Section
- Your name and professional title
- Brief introduction
- Call-to-action buttons

### 👤 About Section
- Personal bio
- Experience summary
- Education details
- Location

### 🎯 Skills Section
- Organized by categories
- Four skill categories by default
- Easily customizable

### 💼 Projects Section
- Project showcase with emoji icons
- Project description
- Technology tags
- Responsive grid layout

### 📧 Contact Section
- Contact form
- Social media links
- Call-to-action

## Color Scheme

The portfolio uses a professional white and green theme:

- **Primary Green**: `#10b981` - Main accent color
- **Dark Green**: `#059669` - Hover states
- **Light Green**: `#d1fae5` - Background accents
- **White**: `#ffffff` - Main background
- **Dark Text**: `#1f2937` - Primary text
- **Light Text**: `#6b7280` - Secondary text

### To Change Colors:

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-green: #10b981;
    --dark-green: #059669;
    --light-green: #d1fae5;
    /* ... other colors */
}
```

## Responsive Design

The portfolio is fully responsive with breakpoints at:
- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px

Mobile features:
- Hamburger menu navigation
- Adjusted font sizes
- Single column layouts
- Touch-friendly buttons

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## How to Deploy

### Option 1: GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files
3. Go to Settings → Pages
4. Select main branch as source
5. Your portfolio is live!

### Option 2: Netlify (Free)
1. Drag and drop your folder to Netlify
2. Your site is deployed automatically

### Option 3: Vercel (Free)
1. Connect your GitHub repository
2. Vercel automatically deploys on push

### Option 4: Traditional Hosting
1. Upload files via FTP
2. Point your domain
3. Your site is live!

## Tips for Enhancement

1. **Add a Profile Picture**
   - Update the hero section with an image
   - Make sure to optimize image sizes

2. **Implement Backend Contact Form**
   - Replace form submission with EmailJS or similar service
   - Add form validation on backend

3. **Add More Sections**
   - Experience timeline
   - Testimonials
   - Blog section

4. **SEO Optimization**
   - Add meta descriptions
   - Use semantic HTML
   - Add Open Graph tags

5. **Performance**
   - Minify CSS and JavaScript
   - Optimize images
   - Use lazy loading

## Customization Examples

### Change Theme to Blue
```css
:root {
    --primary-green: #3b82f6;    /* Blue */
    --dark-green: #1e40af;       /* Dark Blue */
    --light-green: #dbeafe;      /* Light Blue */
}
```

### Add More Sections
1. Add section in HTML
2. Add styling in CSS
3. Add population function in script.js

## Troubleshooting

**Form not submitting?**
- Check browser console for errors
- Ensure all form fields are filled
- For backend integration, use services like Formspree or EmailJS

**Styles not loading?**
- Check file paths are correct
- Clear browser cache
- Make sure styles.css is in the same folder

**Content not updating?**
- Make sure you're editing content.js
- Check spelling of property names
- Reload the browser (Ctrl+Shift+R for hard refresh)

## License

This portfolio template is free to use and modify for personal use.

---

**Happy Portfolio Building! 🚀**

For questions or improvements, feel free to customize and extend this template as needed.
