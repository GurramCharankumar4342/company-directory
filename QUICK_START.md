# 🚀 Quick Start Guide

## ⚡ 30-Second Setup

```bash
cd c:\flm_task\companies-directory
npm install
npm run dev
```

Then open: **http://localhost:5173/**

## 📋 What's Included

✓ 9 Reusable Components
✓ Global State Management (Context API)
✓ 15 Sample Companies
✓ Search, Filter, Sort, Pagination
✓ Responsive Design
✓ Loading/Error States
✓ Dark Modern UI with Tailwind CSS

## 🎯 Key Features

| Feature | How to Use |
|---------|-----------|
| **Search** | Type in search bar to find companies |
| **Filter Industry** | Click industry dropdown |
| **Filter Location** | Click location dropdown |
| **Sort** | Click table column headers |
| **Paginate** | Use Previous/Next buttons |
| **Switch Views** | Click Table/Card view buttons |
| **Clear Filters** | Click "Clear All" button |

## 📁 Project Structure

```
src/
├── components/      → UI Components
├── context/         → State Management
├── hooks/           → Custom Hooks
├── data/            → Mock Data
└── utils/           → Helpers
```

## 🔧 Available Commands

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run lint     # Check code quality
npm run preview  # Preview production build
```

## 📱 Responsive Design

- ✓ Mobile (375px+)
- ✓ Tablet (768px+)
- ✓ Desktop (1024px+)

## 🎨 Customization

### Change Mock Data
Edit: `src/data/companies.json`

### Change Colors/Styling
Edit: `tailwind.config.js`

### Add More Companies
Add objects to `companies.json` array

### Modify Items Per Page
Edit in `src/context/CompanyContext.jsx`:
```javascript
const [itemsPerPage] = useState(10); // Change this
```

## 📚 Documentation

- **README.md** - Full project documentation
- **SETUP_GUIDE.md** - Detailed setup instructions
- **FEATURE_GUIDE.md** - Complete feature reference
- **PROJECT_SUMMARY.md** - Project overview

## 🐛 Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Styles Not Working
```bash
npm install
npm run dev
```

### Module Not Found
```bash
rm -r node_modules
npm install
```

## 🌐 Deploy Anywhere

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Traditional Server
```bash
npm run build
# Upload dist/ folder to server
```

## ✨ Next Steps

1. Open `http://localhost:5173/`
2. Try all features (search, filter, sort)
3. Switch between views
4. Navigate pages
5. Customize with your data
6. Deploy when ready

## 🎓 Learn More

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)

---

**Status**: ✅ Ready to Use!
