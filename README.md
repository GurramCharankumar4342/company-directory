# Companies Directory 🏢

A modern React-based frontend application that displays company data with comprehensive filtering, sorting, and pagination features. Built with React.js, Tailwind CSS, and Vite.

## Features ✨

- **Responsive UI** - Works seamlessly on desktop, tablet, and mobile devices
- **Dual View Modes** - Switch between table and card layout views
- **Advanced Filtering** - Filter companies by industry and location
- **Smart Search** - Search companies by name or description
- **Sorting** - Sort by multiple fields (name, industry, location, employees, founded year)
- **Pagination** - Navigate through results with intuitive pagination controls
- **Loading States** - Beautiful loading spinner during data fetch
- **Error Handling** - Graceful error messages with retry options
- **Empty States** - User-friendly messages when no results found
- **State Management** - React Context API for global state management
- **Mock Data** - Pre-loaded JSON data for immediate demonstration

## Project Structure 📁

```
src/
├── components/              # Reusable React components
│   ├── SearchBar.jsx       # Search input component
│   ├── FilterPanel.jsx     # Industry and location filters
│   ├── CompanyTable.jsx    # Table view with sortable columns
│   ├── CompanyCard.jsx     # Individual company card
│   ├── CompanyCardGrid.jsx # Grid layout for card view
│   ├── ViewSwitcher.jsx    # Toggle between table/card views
│   ├── Pagination.jsx      # Pagination controls
│   ├── LoadingAndError.jsx # Loading, error, and empty states
│   └── index.js            # Barrel export file
├── context/
│   └── CompanyContext.jsx  # Global state management with Context API
├── hooks/
│   └── useCompanies.js     # Custom hook to access company context
├── data/
│   └── companies.json      # Mock data with 15 companies
├── utils/
│   └── helpers.js          # Utility functions
├── App.jsx                 # Main app component
├── App.css                 # App-specific styles (Tailwind directives)
└── index.css               # Global styles (Tailwind setup)
```

## Installation 🚀

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Setup

1. **Clone/Navigate to the project**
   ```bash
   cd c:\flm_task\companies-directory
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173/`

## Usage 💡

### Search Companies
- Type in the search bar to filter companies by name or description
- Results update in real-time

### Filter by Industry
- Use the "Industry" dropdown to filter companies by sector
- Supports multiple industries: Technology, Finance, Healthcare, etc.

### Filter by Location
- Use the "Location" dropdown to narrow results by geographic location
- Shows all available company locations

### Sort Results
- Click on column headers in table view to sort
- Click again to reverse sort order
- Sort indicators (↑/↓/↕) show current sort state

### Switch Views
- Click "📊 Table View" for detailed table layout
- Click "🎴 Card View" for visual card layout
- Both views support all filtering and sorting

### Navigate Pages
- Use Previous/Next buttons or click page numbers
- Shows 10 companies per page by default
- Results counter displays current range

### Clear Filters
- Click "Clear All" button in filter panel
- Resets search, industry, and location filters

## Technologies Used 🛠️

- **React 19.2** - UI framework
- **Vite 7.2** - Build tool and dev server
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Context API** - State management
- **React Hooks** - Component logic and side effects
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## Scripts 📝

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## Component Documentation 📖

### CompanyContext
Global state management providing:
- Companies data
- Filter state (searchTerm, industry, location)
- Sort state (sortBy, sortOrder)
- Pagination state
- Helper functions for filters and sorting

### useCompanies Hook
Custom hook to access company context:
```javascript
const { 
  paginatedCompanies, 
  filters, 
  updateFilters, 
  clearFilters,
  sortBy,
  handleSort,
  currentPage,
  totalPages
} = useCompanies();
```

### SearchBar
- Real-time search input
- Updates context on every keystroke

### FilterPanel
- Industry dropdown selector
- Location dropdown selector
- Results counter
- Clear filters button

### CompanyTable
- Responsive table layout
- Sortable columns with visual indicators
- Industry badges
- Hover effects

### CompanyCard
- Visual company information
- Industry badge
- Employee count
- Founded year
- Website link
- View Details button

### Pagination
- Previous/Next navigation
- Page number buttons
- Current page highlighting
- Results range display

## Data Structure 📊

Each company object contains:
```javascript
{
  id: number,
  name: string,
  location: string,
  industry: string,
  employees: number,
  founded: number,
  website: string,
  description: string
}
```

## Performance Optimizations ⚡

- Efficient filtering and sorting algorithms
- Pagination to limit rendered elements
- Memoized context values
- CSS animations for smooth transitions
- Responsive images and assets

## Browser Support 🌐

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements 🔮

- Infinite scroll implementation
- Advanced search with multiple criteria
- Export data to CSV
- Company detail pages
- User preferences/bookmarks
- API integration for real data
- Dark mode theme
- Multi-language support

## Styling 🎨

The project uses Tailwind CSS with custom configurations:
- Custom color scheme
- Extended animation utilities
- Form styling with @tailwindcss/forms
- Responsive design defaults
- Custom scrollbar styling

## Accessibility ♿

- Semantic HTML structure
- Keyboard navigation support
- Focus states for interactive elements
- ARIA labels where needed
- Color contrast compliance

## License 📄

This project is open source and available under the MIT License.

## Contributing 🤝

Feel free to fork this project and submit pull requests for any improvements.

## Support 💬

For issues or questions, please create an issue in the project repository.
