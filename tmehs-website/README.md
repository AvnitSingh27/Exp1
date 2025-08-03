# The Modern English High School (TMEHS) Website

A modern, responsive website and student dashboard for The Modern English High School, Mumbai.

## 🎯 Project Overview

This project provides a complete web solution for TMEHS, including:
- **Public Website**: Information pages for parents, students, and visitors
- **Student Dashboard**: Secure portal for students to access their academic records
- **Responsive Design**: Mobile-first approach with modern UI/UX
- **Multilingual Ready**: Prepared for future language support

## 🚀 Features

### Public Website
- ✅ Home page with hero section and quick links
- ✅ About Us page with school history and values
- ✅ Admissions page with process and requirements
- ✅ Facilities page showcasing infrastructure
- ✅ Activities page highlighting student life
- ✅ Circulars page for announcements
- ✅ Contact page with form and information

### Student Dashboard
- ✅ Secure login system
- ✅ Student profile and information
- ✅ Academic performance charts
- ✅ Subject-wise grades display
- ✅ Attendance tracking
- ✅ Upcoming events and notices
- ✅ Responsive dashboard design

### Technical Features
- ✅ Modern HTML5 structure
- ✅ Tailwind CSS for styling
- ✅ Vanilla JavaScript for functionality
- ✅ Chart.js for data visualization
- ✅ PapaParse for CSV data handling
- ✅ i18next for multilingual support
- ✅ Responsive and accessible design

## 📁 Project Structure

```
tmehs-website/
│
├── /public/                    # Public-facing HTML pages
│   ├── index.html              # Home / Landing Page
│   ├── about.html              # About Us Page
│   ├── admissions.html         # Admissions Page
│   ├── facilities.html         # Facilities Page
│   ├── activities.html         # Student Life Page
│   ├── circulars.html          # Circulars & Notices
│   └── contact.html            # Contact Us Page
│
├── /dashboard/                 # Protected Dashboard (Student)
│   ├── login.html              # Login page (Student ID only)
│   └── dashboard.html          # Student data & analytics
│
├── /css/
│   └── styles.css              # Custom styles
│
├── /js/
│   ├── main.js                 # Scripts for general pages
│   ├── login.js                # Handles login form + authentication
│   └── dashboard.js            # Handles chart rendering & student data
│
├── /images/                    # Image assets
│   ├── logo.png
│   ├── hero.jpg
│   ├── /gallery/
│   ├── /teachers/
│   ├── /trustees/
│   └── /facilities/
│
├── /downloads/                 # Downloadable files
│   ├── fee-structure.pdf
│   ├── holiday-notice.pdf
│   └── circulars-etc.pdf
│
├── tailwind.config.js          # Tailwind CSS configuration
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- Python 3 (for local development server)
- Modern web browser

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/tmehs/website.git
   cd tmehs-website
   ```

2. **Install dependencies** (optional - for development)
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   # Using Python (recommended for quick start)
   python3 -m http.server 8000
   
   # Or using npm
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:8000/public/index.html
   ```

### Student Dashboard Access

To test the student dashboard:

1. Navigate to: `http://localhost:8000/dashboard/login.html`
2. Use these test credentials:
   - **Student ID**: `TMEHS001`
   - **Password**: `password123`

Additional test accounts:
- `TMEHS002` / `password123`
- `TMEHS003` / `password123`

## 🎨 Customization

### Colors and Branding
The primary color scheme uses TMEHS blue (`#3b82f6`). To customize:

1. Edit `tailwind.config.js` - modify the `tmehs` color palette
2. Update `css/styles.css` - modify custom color variables
3. Replace `/images/logo.png` with your school logo

### Content Updates
- **School Information**: Update content in HTML files
- **Contact Details**: Modify contact information in all pages
- **Images**: Replace placeholder images in `/images/` directory
- **Downloads**: Add actual PDF files to `/downloads/` directory

### Student Data
Currently using mock data. For production:
1. Replace mock authentication in `js/login.js`
2. Connect to real database/API for student data
3. Update `js/dashboard.js` to fetch real student information

## 🔧 Development

### Adding New Pages
1. Create HTML file in `/public/` or `/dashboard/`
2. Follow the existing structure and styling patterns
3. Update navigation links in all pages
4. Add any required JavaScript functionality

### Styling Guidelines
- Use Tailwind CSS classes for styling
- Add custom styles in `css/styles.css`
- Follow mobile-first responsive design
- Maintain accessibility standards

### JavaScript Structure
- `main.js`: General website functionality
- `login.js`: Authentication and login logic
- `dashboard.js`: Dashboard-specific functionality
- Use ES6+ features and modern JavaScript practices

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security Considerations

### Current Implementation
- Client-side authentication (for demo purposes)
- Session storage for login state
- Basic form validation

### Production Recommendations
- Implement server-side authentication
- Use HTTPS for all communications
- Add CSRF protection
- Implement proper session management
- Add rate limiting for login attempts
- Use environment variables for sensitive data

## 📊 Performance Optimization

### Current Optimizations
- CDN-loaded libraries (Tailwind, Chart.js, etc.)
- Optimized images (placeholder for now)
- Minified CSS and JavaScript
- Lazy loading for images

### Future Optimizations
- Image compression and WebP format
- Service worker for caching
- Code splitting for JavaScript
- Database query optimization
- CDN for static assets

## 🚀 Deployment

### Static Hosting (Recommended)
1. Upload all files to your web server
2. Ensure proper file permissions
3. Configure HTTPS
4. Set up domain and DNS

### Cloud Platforms
- **Netlify**: Drag and drop deployment
- **Vercel**: Git-based deployment
- **AWS S3**: Static website hosting
- **GitHub Pages**: Free hosting for public repos

## 📝 Future Enhancements (Phase 2+)

- [ ] Multilingual support (Hindi, Marathi)
- [ ] Admin panel for content management
- [ ] Real-time notifications
- [ ] Online fee payment integration
- [ ] Parent portal
- [ ] Teacher dashboard
- [ ] Mobile app development
- [ ] Advanced analytics and reporting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For technical support or questions:
- **Email**: tech@tmehs.edu.in
- **Phone**: +91-22-1234-5678
- **Website**: https://tmehs.edu.in

## 🙏 Acknowledgments

- Tailwind CSS for the utility-first CSS framework
- Chart.js for data visualization
- PapaParse for CSV parsing
- Google Fonts for typography
- All contributors and supporters

---

**Built with ❤️ for The Modern English High School, Mumbai**