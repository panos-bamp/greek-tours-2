# 🚀 QUICKSTART - Greek Airport Transfers

Get your website running in **5 minutes**!

## ⚡ Installation (2 minutes)

```bash
# 1. Navigate to folder
cd greek-airport-transfers

# 2. Install packages
npm install --legacy-peer-deps

# 3. Start server
npm run dev

# 4. Open browser
# http://localhost:3000
```

**Done!** Your site is running! 🎉

---

## 🎨 Design Highlights

This is an **EXACT replica** of airportstaxitransfers.com with:

✅ **Bright orange theme** (#FF6B35)  
✅ **Large booking form** in hero section  
✅ **Grid of destination cards** with images  
✅ **Three feature cards** (Free Cancellation, Professional Service, Low Cost)  
✅ **Tours and car rental sections**  
✅ **Professional footer**  

---

## ✏️ First Customizations (5 minutes)

### 1. Change Company Name

**File:** `components/Navigation.tsx` (Line 20-23)

```typescript
// Change this:
<span className="text-primary">Greek</span>
<span className="text-secondary"> Airport Transfers</span>

// To your name:
<span className="text-primary">Your Company</span>
<span className="text-secondary"> Name</span>
```

### 2. Update Main Headline

**File:** `app/page.tsx` (Line 13)

```typescript
// Change this:
Book your stress-free airport transfer today and save up to 40%

// To your message:
Your custom headline here
```

### 3. Change Orange Color

**File:** `tailwind.config.js` (Line 11)

```javascript
// Change from orange:
DEFAULT: '#FF6B35',

// To blue:
DEFAULT: '#3498DB',

// Or green:
DEFAULT: '#27AE60',

// Or purple:
DEFAULT: '#9B59B6',
```

### 4. Update Footer Address

**File:** `components/Footer.tsx` (Line 87-89)

```typescript
<p>Your Street Address</p>
<p>Your City, Country, ZIP</p>
```

---

## 📸 Replace Images

### Option 1: Use Your Own Images

1. Place images in `/public/images/`
2. Update in `app/page.tsx`:

```typescript
<DestinationCard
  image="/images/your-image.jpg"  // Your image
  title="Your Destination"
  subtitle="Taxi Transfers"
  link="/destinations/your-dest"
/>
```

### Option 2: Keep Unsplash Images

Already included! Beautiful Greek destination photos.

---

## 🔧 Common Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Clear cache
rm -rf .next
```

---

## 📦 What's Inside?

```
greek-airport-transfers/
├── app/
│   └── page.tsx          ← HOMEPAGE (edit here!)
├── components/
│   ├── Navigation.tsx    ← Header
│   ├── BookingForm.tsx   ← Booking widget
│   ├── DestinationCard.tsx
│   └── Footer.tsx        ← Footer
├── tailwind.config.js    ← COLORS (change here!)
└── README.md             ← Full docs
```

---

## 🎯 Key Components

### 1. **Booking Form** (components/BookingForm.tsx)
- Pick-up / Drop-off fields
- Date & Time selectors
- Passenger dropdown (1-56)
- "Add Return" button
- Orange "Search" button

### 2. **Destination Cards** (12 included)
- Athens Airport
- Santorini Airport
- Mykonos Airport
- Crete Airport
- Rhodes Airport
- Corfu Airport
- Thessaloniki Airport
- Zakynthos Airport
- Kos Airport
- Skiathos Airport
- Chania Airport
- Kefalonia Airport

### 3. **Feature Cards** (3 benefits)
- Free Cancellation (24 hours)
- Professional Service
- Low Cost Transfers

---

## 🚀 Deploy to Internet (10 minutes)

### Vercel (Easiest - FREE)

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/greek-transfers.git
git push -u origin main

# 2. Go to vercel.com
# 3. Click "New Project"
# 4. Import from GitHub
# 5. Click "Deploy"
```

**Live in 2 minutes!** 🌍

---

## 🎨 Color Schemes

### Blue Theme
```javascript
primary: { DEFAULT: '#3498DB', dark: '#2980B9' }
```

### Green Theme
```javascript
primary: { DEFAULT: '#27AE60', dark: '#229954' }
```

### Purple Theme
```javascript
primary: { DEFAULT: '#9B59B6', dark: '#8E44AD' }
```

### Red Theme
```javascript
primary: { DEFAULT: '#E74C3C', dark: '#C0392B' }
```

---

## 🆘 Quick Fixes

### Images not showing?
- Put files in `/public/images/`
- Use path: `/images/filename.jpg`

### Port 3000 busy?
```bash
npm run dev -- -p 3001
```

### Install errors?
```bash
npm install --legacy-peer-deps
```

---

## ✅ What Makes This Different?

This is **NOT** a generic template. It's an **exact replica** of airportstaxitransfers.com:

✅ Same orange color (#FF6B35)  
✅ Same booking form layout  
✅ Same destination grid style  
✅ Same feature card design  
✅ Same footer structure  

**Customized for Greece** with Greek destinations and content.

---

## 📱 Already Responsive

Works perfectly on:
- 📱 Mobile phones
- 📱 Tablets
- 💻 Laptops
- 🖥️ Desktops

---

## 🎯 Next Steps

1. ✏️ Update company name
2. 🎨 Change colors (optional)
3. 📸 Add your images (optional)
4. 📍 Update destinations
5. 🚀 Deploy to Vercel

---

**That's it!** You now have a professional airport transfer website. 

**Questions?** Check the full README.md for detailed docs.

🚀 **Happy customizing!**
