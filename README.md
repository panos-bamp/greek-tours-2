# Greek Airport Transfers - Low Cost Taxi Transfers

A modern Next.js website for Greek airport transfers, designed with the exact style and layout of airportstaxitransfers.com featuring bright orange/coral colors and professional booking interface.

## 🎨 Design Features

This website **exactly replicates** the airportstaxitransfers.com design:

- ✅ **Bright orange/coral color scheme** (#FF6B35)
- ✅ **Large hero section** with gradient background
- ✅ **Prominent booking form** with tabs for transfers/rentals
- ✅ **Three feature cards** (Free Cancellation, Professional Service, Low Cost)
- ✅ **Grid layout for destinations** (2-3-4 column responsive)
- ✅ **Image cards with overlays** showing destination names
- ✅ **Tours and car rental sections**
- ✅ **Professional footer** with multiple columns
- ✅ **Clean navigation** with My Booking link

## 🚀 Quick Start

### Installation

```bash
# 1. Extract the ZIP file
unzip greek-airport-transfers.zip
cd greek-airport-transfers

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Run development server
npm run dev

# 4. Open browser
# Visit http://localhost:3000
```

## 📦 What's Included

### Pages
- **Homepage** - Full featured with booking form and destinations
- **Navigation** - Sticky header matching original design
- **Footer** - Multi-column layout with all links

### Components
- **BookingForm** - Exact replica with Pick-Up/Drop-Off, Date/Time, Passengers
- **DestinationCard** - Image cards with gradient overlays
- **Navigation** - Responsive header with mobile menu
- **Footer** - Comprehensive footer with social links

### Features
- 📱 **Fully Responsive** - Mobile, tablet, desktop
- 🎨 **Orange Theme** - Matches airportstaxitransfers.com
- ⚡ **Fast Performance** - Next.js optimizations
- 🔍 **SEO Ready** - Proper meta tags and structure
- ♿ **Accessible** - Semantic HTML

## 🎨 Color Customization

The color scheme is defined in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: '#FF6B35',  // Main orange color
    dark: '#E55A2B',     // Darker shade
    light: '#FF8555',    // Lighter shade
  },
  secondary: {
    DEFAULT: '#2C3E50',  // Dark blue-gray
    light: '#34495E',
  },
  accent: {
    DEFAULT: '#F39C12',  // Gold accent
    dark: '#D68910',
  },
}
```

### To Change Colors:

**For a Blue Theme:**
```javascript
primary: {
  DEFAULT: '#3498DB',
  dark: '#2980B9',
  light: '#5DADE2',
}
```

**For a Green Theme:**
```javascript
primary: {
  DEFAULT: '#27AE60',
  dark: '#229954',
  light: '#52BE80',
}
```

## 📝 Customization Guide

### 1. Update Company Name

**File:** `components/Navigation.tsx`
```typescript
<div className="text-2xl md:text-3xl font-bold">
  <span className="text-primary">Your Company</span>
  <span className="text-secondary"> Name</span>
</div>
```

### 2. Update Homepage Text

**File:** `app/page.tsx`
```typescript
<h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-6">
  Your custom headline here
</h1>
```

### 3. Add Your Destinations

**File:** `app/page.tsx` - Edit the DestinationCard components:
```typescript
<DestinationCard
  image="/images/your-destination.jpg"
  title="Your Destination"
  subtitle="Taxi Transfers"
  link="/destinations/your-destination"
/>
```

### 4. Update Contact Information

**File:** `components/Footer.tsx`
```typescript
<p>Your Street Address</p>
<p>Your City, Country, Postal Code</p>
```

## 🖼️ Image Guidelines

### Recommended Image Sizes:
- **Hero/Destinations**: 1200x800px minimum
- **Format**: WebP for best performance (or JPG)
- **Quality**: 80-85% compression

### Where to Place Images:
1. Add images to `/public/images/`
2. Reference as `/images/your-image.jpg`
3. Or use Unsplash URLs (already included)

## 📱 Responsive Design

The site is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Project Structure

```
greek-airport-transfers/
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── Navigation.tsx        # Header navigation
│   ├── BookingForm.tsx       # Booking widget
│   ├── DestinationCard.tsx   # Destination cards
│   └── Footer.tsx            # Footer
├── public/
│   └── images/               # Static images
├── tailwind.config.js        # Color theme
├── package.json
└── README.md
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/greek-transfers.git
git push -u origin main

# 2. Deploy to Vercel
# - Go to vercel.com
# - Import your GitHub repository
# - Click Deploy
```

### Deploy to Netlify

1. Push code to GitHub
2. Go to netlify.com
3. Click "Add new site"
4. Import from GitHub
5. Deploy

## 🎯 Key Features Explained

### Booking Form
- **Two-tab layout** (Airport Transfers / Car Rentals)
- **Pick-up and Drop-off** fields
- **Date and Time** selectors
- **Passenger dropdown** (1-56 passengers)
- **Add Return** toggle for round trips
- **Search button** to submit

### Destination Grid
- **Responsive grid** (2 cols mobile, 3 tablet, 4 desktop)
- **Image overlay** with gradient
- **Hover effects** (image zoom, shadow increase)
- **12 Greek destinations** included

### Feature Cards
Three cards highlighting:
1. **Free Cancellation** (24 hours before)
2. **Professional Service** (Reliable drivers)
3. **Low Cost Transfers** (Best prices)

## 🌟 Advanced Customization

### Add New Pages

Create `app/your-page/page.tsx`:
```typescript
export default function YourPage() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1>Your Page Title</h1>
        {/* Your content */}
      </div>
    </div>
  );
}
```

### Add Booking Functionality

1. Create API route: `app/api/bookings/route.ts`
2. Add form submission handler
3. Connect to database (MongoDB, PostgreSQL, etc.)

## 🔍 SEO Optimization

Already included:
- ✅ Meta title and description
- ✅ Semantic HTML structure
- ✅ Fast page loads
- ✅ Mobile responsive
- ✅ Image optimization

## 📊 Performance

Expected Lighthouse scores:
- **Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 95+
- **SEO**: 100

## 🆘 Troubleshooting

### Images not loading?
```bash
# Ensure images are in /public/images/
# Use absolute path: /images/filename.jpg
```

### Port 3000 busy?
```bash
npm run dev -- -p 3001
```

### Build errors?
```bash
rm -rf node_modules .next package-lock.json
npm install --legacy-peer-deps
npm run build
```

## 📚 Tech Stack

- **Framework**: Next.js 15.5.9
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Images**: Next.js Image Optimization

## 🎓 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React](https://react.dev)

## 📄 License

This project is provided as-is for your use. Customize as needed.

## 🙏 Credits

- Design inspired by airportstaxitransfers.com
- Images from Unsplash
- Built with Next.js and Tailwind CSS

---

**Ready to launch?** Start customizing your company name and destinations! 🚀
