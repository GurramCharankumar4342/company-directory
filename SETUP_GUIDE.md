# Companies Directory - Setup & Configuration Guide

## Prerequisites

### System Requirements
- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher (or yarn/pnpm)
- **Operating System**: Windows, macOS, or Linux
- **Disk Space**: ~500MB for node_modules

### Check Your Version
```bash
node --version  # Should be v16+
npm --version   # Should be v7+
```

## Installation Steps

### 1. Navigate to Project Directory
```bash
cd c:\flm_task\companies-directory
```

### 2. Install Dependencies
The project is pre-configured with the necessary packages:

```bash
npm install
```

**What gets installed**:
- React 19.2.0
- Vite 7.2.2
- Tailwind CSS 3.4.14
- PostCSS 8.4.41
- Autoprefixer 10.4.20
- ESLint with React plugins
- TypeScript types

### 3. Verify Installation
```bash
npm list react react-dom
```

Should show versions matching package.json.

## Development Setup

### Start Development Server
```bash
npm run dev
```

**Output**:
```
VITE v7.2.2  ready in 1234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Access the Application
Open your browser and navigate to: `http://localhost:5173/`

### Hot Module Replacement (HMR)
- Changes save automatically
- Browser updates without refresh
- State is preserved during reloads

### Stop Development Server
- Press `Ctrl+C` in terminal
- Or press `h` then `Enter` for help menu

## Build Setup

### Production Build
```bash
npm run build
```

**Output**:
- Creates `dist/` folder with optimized files
- Minifies all assets
- Generates source maps for debugging
- Ready for deployment

### Preview Production Build Locally
```bash
npm run preview
```

**Note**: This runs the production build locally for testing before deployment.

## Configuration Files

### `tailwind.config.js`
Main Tailwind CSS configuration.

**Key settings**:
```javascript
{
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: { /* custom colors */ },
      animation: { /* custom animations */ },
    },
  },
  plugins: [require('@tailwindcss/forms')],
}
```

**Customize**:
- Add color palette
- Extend spacing
- Add custom animations
- Install additional plugins

### `postcss.config.js`
PostCSS configuration for CSS processing.

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

**Purpose**:
- Processes Tailwind directives
- Adds vendor prefixes
- Optimizes CSS output

### `vite.config.js`
Vite bundler configuration.

**Current setup**:
- React plugin with refresh
- Development optimization
- Build configuration

**Customize**:
- Add proxy for API
- Configure environment variables
- Customize build output
- Add additional plugins

### `eslint.config.js`
ESLint configuration for code quality.

**Includes**:
- React hook rules
- React refresh plugin
- Global variables

### `package.json`
Project metadata and dependencies.

**Scripts**:
- `dev`: Start development server
- `build`: Create production build
- `lint`: Run ESLint
- `preview`: Preview production build

**Dependencies**:
- React and React DOM
- Development tools

## Environment Variables

### Create `.env` File
```bash
# In project root directory
echo > .env
```

### Environment Variables
```
# Development
VITE_API_URL=http://localhost:3000/api
VITE_ENV=development

# Production
VITE_API_URL=https://api.example.com
VITE_ENV=production
```

### Access in Code
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
const env = import.meta.env.VITE_ENV;
```

## Project Structure Deep Dive

### `/public`
Static assets not processed by bundler:
- Favicons
- Robots.txt
- Manifest files

### `/src`
Application source code:

**Components** (`/src/components/`)
- Reusable UI components
- Each component = one responsibility
- Organized by feature

**Context** (`/src/context/`)
- Global state management
- CompanyProvider
- Custom context setup

**Hooks** (`/src/hooks/`)
- Custom React hooks
- Business logic extraction
- Reusable hook logic

**Data** (`/src/data/`)
- Static data files
- Mock data for development
- JSON configuration

**Utils** (`/src/utils/`)
- Utility functions
- Helper functions
- Format/transform functions

**Root Files**:
- `App.jsx`: Root component
- `main.jsx`: Entry point
- `index.css`: Global styles
- `App.css`: App-specific styles

## Customization Guide

### Adding a New Page
1. Create component in `/src/components/`
2. Add route in App.jsx or use Views
3. Update context if needed

### Modifying Mock Data
1. Edit `/src/data/companies.json`
2. Add/remove/modify company objects
3. Restart dev server

### Changing Tailwind Theme
1. Open `tailwind.config.js`
2. Modify `theme.extend` section
3. Add custom colors, fonts, spacing

### Adding a New Component
1. Create file in `/src/components/YourComponent.jsx`
2. Import hooks if needed
3. Export component
4. Add to `index.js` if reusable

### API Integration
1. Create `/src/services/api.js`
2. Add fetch functions
3. Update CompanyContext to call API
4. Set environment variables

## Debugging

### Browser DevTools
- Open DevTools: `F12` or `Ctrl+Shift+I`
- React DevTools extension recommended
- Redux DevTools for state debugging

### Console Logging
```javascript
console.log('Debug info:', variable);
console.error('Error occurred:', error);
```

### React DevTools
- Install browser extension
- Inspect component tree
- View props and state
- Track hooks

### ESLint Errors
```bash
npm run lint
```

Fixes most issues automatically:
```bash
npx eslint . --fix
```

## Performance Optimization

### Identify Bottlenecks
1. Open DevTools Performance tab
2. Record interaction
3. Analyze timeline
4. Look for long tasks

### Code Splitting
```javascript
// Lazy load components
const Component = React.lazy(() => import('./Component'));
```

### Image Optimization
- Use appropriate formats (WebP)
- Compress before adding
- Use responsive images

### Bundle Analysis
```bash
npm install --save-dev rollup-plugin-visualizer
```

## Troubleshooting

### Port 5173 Already in Use
```bash
# Find process on port
netstat -ano | findstr :5173

# Kill process (Windows)
taskkill /PID <PID> /F

# Or use different port
npm run dev -- --port 3000
```

### Module Not Found Error
```
Error: Cannot find module './components'
```

**Solution**:
- Check file path spelling
- Verify file exists
- Check relative paths
- Clear node_modules: `npm install`

### Styles Not Applying
```
Tailwind CSS not working
```

**Solutions**:
- Verify `postcss.config.js` exists
- Check `tailwind.config.js` content paths
- Restart dev server
- Clear browser cache

### React Hook Errors
```
Hook called outside component
```

**Solutions**:
- Import hook: `import { useState } from 'react'`
- Use in component body, not conditionally
- Don't call in loops or callbacks

### Context Not Updating
```
Component not re-rendering
```

**Solutions**:
- Verify Provider wraps component
- Check useContext hook import
- Verify state updates
- Clear React cache

## Deployment

### Build for Production
```bash
npm run build
```

### Deployment Options

#### Vercel
```bash
npm i -g vercel
vercel
```

#### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

#### GitHub Pages
1. Add to package.json: `"homepage": "https://username.github.io/repo"`
2. Build and deploy
3. Configure repository settings

#### Docker Deployment
Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "dev"]
```

## Performance Monitoring

### Lighthouse Testing
1. Open DevTools
2. Go to Lighthouse tab
3. Audit for performance
4. Implement suggestions

### Web Vitals
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Cumulative Layout Shift (CLS)

## Security Considerations

### Dependency Auditing
```bash
npm audit
npm audit fix
```

### Code Quality
```bash
npm run lint
npm run lint -- --fix
```

### Environment Secrets
- Never commit `.env` file
- Use environment variables for secrets
- Add `.env` to `.gitignore`

## Version Management

### Update Packages
```bash
# Check outdated packages
npm outdated

# Update all packages
npm update

# Update specific package
npm install package@latest

# Check for vulnerabilities
npm audit
```

### Lock File
- `package-lock.json` ensures consistent installs
- Commit to version control
- Don't manually edit

## Git Integration

### Initialize Repository
```bash
git init
git add .
git commit -m "Initial commit"
```

### Ignoring Files
`.gitignore` includes:
- node_modules/
- dist/
- .env
- .DS_Store

## Next Steps

1. **Explore the Code**: Review component architecture
2. **Modify Mock Data**: Update companies.json with your data
3. **Customize Styling**: Adjust Tailwind colors and theme
4. **Add Features**: Extend with new components
5. **Deploy**: Push to production environment

## Support Resources

- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com
- **npm Docs**: https://docs.npmjs.com
- **Node.js Docs**: https://nodejs.org/docs

## Quick Command Reference

```bash
# Installation
npm install

# Development
npm run dev
npm run lint

# Production
npm run build
npm run preview

# Cleanup
rm -r node_modules dist
npm install
```

---

**Last Updated**: November 2025
**Version**: 1.0.0
