# Pura Vida Pets - Landing Page

A conversion-focused landing page for Pura Vida Pets, a pack walking dog company serving Somerset, Union, and Morris County, New Jersey.

## 🚀 Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **SEO Optimized**: Complete meta tags, JSON-LD schema, and semantic HTML
- **Accessibility**: WCAG AA compliant with proper focus states and alt text
- **Performance**: Lazy-loaded images and optimized assets
- **Conversion Focused**: Clear CTAs and booking section

## 🎨 Design System

### Color Palette
- Primary Green: `#606C38`
- Deep Green: `#283618`
- Warm Cream: `#FEFAE0`
- Accent: `#DDA15E`
- CTA Hover: `#BC6C25`

### Typography
- Display Font: Cormorant (Google Fonts)
- Body Font: Inter (Google Fonts)

## 📱 Sections

1. **Hero**: Compelling headline with primary and secondary CTAs
2. **Trust Badges**: Insured & Bonded, Certified Handlers, GPS Updates
3. **How It Works**: 3-step process explanation
4. **Benefits**: 6-grid layout highlighting pack walking advantages
5. **Reviews**: Social proof with 5-star testimonials
6. **Service Areas**: Organized by county (Somerset, Union, Morris)
7. **About**: Brand story and handler qualifications
8. **Booking**: High Level calendar integration placeholder
9. **Footer**: Contact info and quick links

## 🛠️ Setup & Installation

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm start
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## 📝 Customization

### Business Information
Update the following placeholders in the code:
- Phone number: `(XXX) XXX-XXXX`
- Email: `info@puravidapets.com`
- Website URL: `https://puravidapets.com`

### High Level Calendar Integration
Replace the booking section placeholder with your High Level calendar embed code:
```jsx
// In PuraVidaLanding.jsx, replace the placeholder div with:
<div dangerouslySetInnerHTML={{ __html: yourHighLevelCalendarHTML }} />
```

### Images
Replace Unsplash placeholder images with your own:
- Hero background: Pack of dogs on trail
- About section: Professional handler with dogs
- Add your own dog photos throughout

### Reviews
Update the testimonials with real customer reviews and locations.

## 🎯 SEO Features

- **Meta Tags**: Title, description, keywords, Open Graph, Twitter Cards
- **JSON-LD Schema**: LocalBusiness structured data
- **Semantic HTML**: Proper heading hierarchy (H1, H2, H3)
- **Canonical URL**: Prevents duplicate content issues
- **Local SEO**: Service area targeting for NJ counties

## ♿ Accessibility Features

- **Keyboard Navigation**: Visible focus states
- **Alt Text**: Descriptive image alternatives
- **Semantic HTML**: Proper ARIA labels and structure
- **Color Contrast**: WCAG AA compliant color combinations
- **Screen Reader**: Optimized for assistive technologies

## 📊 Performance

- **Lazy Loading**: Images load as needed
- **Optimized Fonts**: Google Fonts with display=swap
- **Minimal Dependencies**: Only essential packages
- **Responsive Images**: Proper sizing for different devices

## 🚀 Deployment

The project is ready for deployment to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront

Simply run `npm run build` and upload the `build` folder contents.

## 📞 Support

For questions about this landing page implementation, refer to the code comments or contact the development team.

---

**Built with ❤️ using React and Tailwind CSS**