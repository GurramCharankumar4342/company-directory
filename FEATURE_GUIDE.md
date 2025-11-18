# Companies Directory - Feature Guide

## Overview
The Companies Directory is a fully-featured React application that demonstrates modern web development practices including:
- Component-based architecture
- State management with Context API
- Responsive design with Tailwind CSS
- Mock data integration
- Advanced filtering and sorting
- Pagination
- Error handling and loading states

## Core Features

### 1. Search Functionality
**Location**: SearchBar component
**Features**:
- Real-time search as you type
- Searches company names and descriptions
- Case-insensitive matching
- Instant results update

**How to use**:
1. Locate the search input at the top of the page
2. Type any keyword
3. Results filter automatically

### 2. Industry Filtering
**Location**: FilterPanel component
**Features**:
- Dropdown list of all available industries
- Single selection filtering
- Shows count of matching results
- Industries extracted from mock data

**Available Industries**:
- Technology
- Finance
- Energy
- Healthcare
- Retail
- Media
- Automotive
- Food & Beverage
- Education
- Logistics
- Construction

### 3. Location Filtering
**Location**: FilterPanel component
**Features**:
- Dropdown list of all available locations
- Single selection filtering
- Works in combination with other filters

**Available Locations**:
- San Francisco, CA
- New York, NY
- Denver, CO
- Boston, MA
- Chicago, IL
- Seattle, WA
- Los Angeles, CA
- Detroit, MI
- Portland, OR
- Austin, TX
- Houston, TX
- Philadelphia, PA
- Atlanta, GA

### 4. Sorting
**Location**: CompanyTable component headers
**Features**:
- Click column headers to sort
- Visual sort indicators (↑ ascending, ↓ descending, ↕ unsorted)
- Sortable fields:
  - Company Name (A-Z)
  - Industry
  - Location
  - Employees (numeric)
  - Founded (year)

**How to use**:
1. Switch to Table View
2. Click any column header to sort
3. Click again to reverse sort order
4. Indicators show current sort state

### 5. Pagination
**Location**: Bottom of results
**Features**:
- Display 10 companies per page
- Previous/Next buttons
- Direct page number buttons
- Current page highlighting
- Results range display (e.g., "Showing 1 to 10 of 15")
- Automatic reset when filters change

**How to use**:
1. Use Previous/Next buttons to navigate
2. Or click specific page numbers
3. Current page always highlighted in blue

### 6. View Switching
**Location**: Above the company list
**Features**:
- Two view modes: Table and Card
- Both support all filters and sorting
- Responsive layout adjustments

**Table View**:
- Detailed information in rows
- Sortable columns
- Best for bulk viewing
- Compact and data-dense

**Card View**:
- Visual card layouts
- 1 column on mobile, 2 on tablet, 3 on desktop
- Better for visual browsing
- Shows all company details

### 7. Clear Filters
**Location**: FilterPanel component
**Features**:
- Single button to reset all filters
- Clears:
  - Search term
  - Industry filter
  - Location filter
- Returns to first page
- Button only appears when filters are active

### 8. Loading State
**When triggered**:
- Application startup
- Data fetch simulated delay

**Display**:
- Animated spinner
- "Loading companies..." message
- Prevents interaction until complete

### 9. Error Handling
**Features**:
- Error messages with context
- Retry functionality
- Prevents broken UI states

### 10. Empty State
**When triggered**:
- No companies match current filters
- After clearing all results

**Display**:
- Icon and message
- Helpful suggestion to adjust filters

## Data Structure

### Mock Data File
**Location**: `src/data/companies.json`
**Format**: JSON array of company objects

### Company Object Properties
```javascript
{
  id: number,              // Unique identifier
  name: string,            // Company name
  location: string,        // City, State
  industry: string,        // Industry sector
  employees: number,       // Number of employees
  founded: number,         // Year founded
  website: string,         // Website URL
  description: string      // Brief description
}
```

### Sample Data
The application includes 15 sample companies with diverse:
- Industries (Technology, Finance, Healthcare, etc.)
- Locations (West Coast, East Coast, Midwest)
- Company sizes (800 to 8000 employees)
- Founded years (1995 to 2018)

## State Management

### Context API Architecture
**Provider**: CompanyProvider
**Location**: `src/context/CompanyContext.jsx`

**Managed State**:
- `companies`: All loaded companies
- `filteredCompanies`: Results after filtering
- `paginatedCompanies`: Current page results
- `filters`: Active filter values
- `sortBy`: Current sort field
- `sortOrder`: Ascending or descending
- `currentPage`: Current pagination page
- `loading`: Data loading state
- `error`: Error messages

**Available Functions**:
- `updateFilters()`: Update filter state
- `clearFilters()`: Reset all filters
- `handleSort()`: Toggle sort on field
- `setCurrentPage()`: Change pagination page

### Custom Hook
**File**: `src/hooks/useCompanies.js`
**Usage**:
```javascript
import { useCompanies } from '../hooks/useCompanies';

const MyComponent = () => {
  const { paginatedCompanies, filters, updateFilters } = useCompanies();
  // Use context values and methods
};
```

## Component Architecture

### App Component
- Entry point for the application
- Wraps everything with CompanyProvider
- Renders header, main content, footer

### SearchBar
- Input field for text search
- Updates searchTerm in context
- Debounced updates (real-time)

### FilterPanel
- Industry dropdown
- Location dropdown
- Results counter
- Clear All button

### CompanyTable
- Responsive table layout
- Sortable headers
- Industry badges
- Hover effects
- Desktop-focused view

### CompanyCard
- Visual company information
- Four info sections
- Industry badge
- Website link

### CompanyCardGrid
- Responsive grid layout
- 1-3 columns depending on screen size
- Maps company cards

### Pagination
- Page navigation controls
- Smart page number generation
- Results display
- Previous/Next buttons

### LoadingAndError
- LoadingSpinner component
- ErrorMessage component
- NoResults component
- Reusable in any component

### ViewSwitcher
- Toggle buttons
- Switches between CompanyTable and CompanyCardGrid

## Styling

### Tailwind CSS Setup
**Configuration**: `tailwind.config.js`
**PostCSS**: `postcss.config.js`
**Entry Point**: `src/index.css`

### Key Styling Features
- Responsive classes (sm:, md:, lg:, xl:)
- Flexbox and grid layouts
- Color scheme (blues, grays)
- Shadows and hover effects
- Rounded corners
- Animations

### Custom Extensions
- Fade-in animation
- Custom color schemes
- Extended shadow utilities
- Focus states for accessibility

## Performance Optimizations

### Rendering Efficiency
- Pagination limits rendered items
- Memoized selectors
- Efficient filter algorithms
- Optimized re-renders

### Loading Optimization
- Lazy component loading
- CSS modules when needed
- Async data simulation

### UX Optimizations
- Smooth transitions
- Visual feedback
- Responsive design
- Keyboard navigation

## Accessibility Features

### Semantic HTML
- Proper heading hierarchy
- Form labels
- Button semantics
- Link colors

### Keyboard Navigation
- Tab through elements
- Enter/Space for buttons
- Dropdown arrow keys
- Focus indicators

### Visual Accessibility
- Color contrast ratios
- Focus rings
- ARIA labels where needed
- Error message clarity

## Browser Compatibility

**Tested and supported**:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## File Organization Best Practices

```
src/
├── components/          # Reusable UI components
├── context/            # State management
├── hooks/              # Custom React hooks
├── data/               # Static data files
├── utils/              # Utility functions
├── App.jsx             # Root component
├── App.css             # App styles
├── main.jsx            # React entry point
└── index.css           # Global styles
```

## Development Workflow

### Adding a New Feature
1. Create component in `src/components/`
2. Import in parent or use context hook
3. Update context if state needed
4. Add styles with Tailwind classes
5. Test filtering/sorting/pagination integration

### Modifying Existing Features
1. Locate component file
2. Update logic or UI
3. Test with different data states
4. Check responsive design
5. Verify all filters still work

### Styling Workflow
1. Use Tailwind utility classes
2. Add custom CSS only when needed
3. Update `tailwind.config.js` for custom theme
4. Test on multiple screen sizes

## Testing Tips

### Filter Testing
- Search with various keywords
- Test each industry
- Test each location
- Combine multiple filters
- Test clear filters

### Sorting Testing
- Click each column header
- Verify ascending/descending
- Check data types sort correctly
- Verify sorting persists with pagination

### Pagination Testing
- Check page count calculation
- Navigate all pages
- Verify results display correctly
- Check filter reset on new search

### View Testing
- Switch between table and card views
- Verify responsiveness on different screen sizes
- Check mobile layout (card view on mobile)
- Test touch interactions

### State Testing
- Monitor filter state updates
- Check pagination state changes
- Verify loading state display
- Test error scenarios

## Deployment Considerations

### Build Process
```bash
npm run build
```
- Creates optimized production build
- Minifies CSS and JavaScript
- Bundles all assets
- Outputs to `dist/` folder

### Environment Setup
- Set `NODE_ENV=production`
- Configure API endpoints if needed
- Add environment variables file
- Update asset paths if needed

### Performance Checklist
- Minified bundle size
- CSS loading optimization
- Image optimization
- Caching strategies
- CDN for assets

## Future Enhancement Ideas

1. **Backend Integration**
   - Replace mock data with API calls
   - Add real-time search
   - Implement user authentication

2. **Advanced Features**
   - Company detail pages
   - User favorites/bookmarks
   - Export to CSV/PDF
   - Advanced search with multiple criteria

3. **UI Enhancements**
   - Dark mode theme
   - Custom date range filter
   - Company comparison view
   - Analytics dashboard

4. **Performance**
   - Infinite scroll alternative
   - Virtual scrolling for large lists
   - Service worker for offline mode
   - Data caching strategies

5. **Internationalization**
   - Multi-language support
   - Localized number formatting
   - Date localization
   - RTL language support

## Troubleshooting

### Application not starting
```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install
npm run dev
```

### Styles not applying
- Check Tailwind CSS configuration
- Verify postcss.config.js exists
- Clear browser cache
- Restart dev server

### Filters not working
- Check CompanyContext import
- Verify useCompanies hook usage
- Check filter value types
- Review filter logic in context

### Pagination shows wrong count
- Verify itemsPerPage value
- Check filtered companies array
- Review page calculation logic
- Clear browser local storage if persisting

## Resources

- React Documentation: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- Vite Documentation: https://vite.dev
- Context API Guide: https://react.dev/reference/react/useContext
- ESLint: https://eslint.org

