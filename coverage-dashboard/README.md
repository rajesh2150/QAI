# JaCoCo Coverage Dashboard

A modern, enterprise-grade React application for visualizing and analyzing JaCoCo code coverage reports.

## Features

- **Dashboard**: Real-time coverage summary with line, branch, method, and class coverage metrics
- **Modules View**: Sortable table with search and filtering for all packages and classes
- **File-Level Details**: Line-by-line coverage visualization with syntax highlighting
- **Reports**: Module-wise coverage charts and trend analysis
- **Charts**: Line charts for trends, bar charts for module comparison, pie charts for distribution
- **Dark Mode**: Full dark/light mode support
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Loading States**: Skeleton loaders for better UX
- **Error Handling**: Comprehensive error display and retry mechanisms

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Charts and graphs
- **Zustand** - State management
- **Axios** - HTTP client
- **React Router** - Routing
- **Lucide React** - Icons

## Project Structure

```
src/
├── components/        # Reusable UI components
├── pages/            # Page components
├── services/         # API services
├── store/            # Zustand store
├── hooks/            # Custom React hooks
├── types/            # TypeScript interfaces
├── App.tsx           # Main app component
├── main.tsx          # Entry point
└── index.css         # Global styles
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure API endpoint (optional):
```bash
# In vite.config.ts, update the proxy target or set environment variable
REACT_APP_API_URL=http://your-backend:8080/api
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## API Endpoints

The application expects the following backend endpoints:

- `GET /api/coverage/summary` - Overall coverage summary
- `GET /api/coverage/modules` - List of all modules with coverage data
- `GET /api/coverage/class/{name}` - Detailed coverage for a specific class
- `GET /api/coverage/trend` - Coverage trend over time

### Example Response Formats

**Summary:**
```json
{
  "lineCoverage": 85.5,
  "branchCoverage": 78.2,
  "methodCoverage": 90.1,
  "classCoverage": 95.0,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

**Modules:**
```json
[
  {
    "id": "1",
    "name": "com.example.service",
    "coverage": 85.5,
    "missedLines": 150,
    "coveredLines": 850,
    "methods": 45,
    "classes": 8
  }
]
```

**Class Detail:**
```json
{
  "name": "UserService",
  "package": "com.example.service",
  "lineCoverage": 88.5,
  "branchCoverage": 80.0,
  "methodCoverage": 92.0,
  "lines": [
    {
      "lineNumber": 1,
      "content": "public class UserService {",
      "covered": true,
      "hitCount": 5
    }
  ]
}
```

**Trend:**
```json
[
  {
    "date": "2024-01-10",
    "coverage": 82.5
  },
  {
    "date": "2024-01-11",
    "coverage": 83.2
  }
]
```

## Features in Detail

### Dashboard
- Overview of all coverage metrics in cards with trends
- Circular progress indicators for each coverage type
- Coverage trend line chart
- Coverage distribution pie chart

### Modules View
- Searchable table of all modules/packages
- Sortable columns: Name, Coverage %, Covered Lines, Missed Lines
- Click on a row to view file-level details
- Real-time filtering

### Reports
- Module-wise coverage comparison bar chart
- Top covered modules list
- Total statistics (modules, lines, coverage %)

### File Details
- Line-by-line code coverage view
- Green highlighting for covered lines
- Red highlighting for uncovered lines
- Hit counts for each line
- Coverage metrics for the class

## Styling

The application uses Tailwind CSS with custom theme extensions:
- Dark mode support with `dark:` prefix classes
- Custom colors: primary (#0f172a), secondary (#1e293b), accent (#ef4444)
- Enterprise-style cards with shadows
- Smooth transitions and hover effects

## State Management

Zustand is used for global state:
- `isDarkMode` - Dark mode toggle state
- `summary` - Coverage summary data
- `modules` - List of modules
- `loading` - Loading state
- `error` - Error messages
- `selectedModule` - Currently selected module

## Custom Hooks

- `useCoverageSummary()` - Fetch and manage summary data
- `useModules()` - Fetch and manage modules data
- `useCoverageTrend()` - Fetch and manage trend data

## Components

### Layout
- `Navbar` - Top navigation bar with dark mode toggle
- `Sidebar` - Left sidebar with navigation links

### Cards & Display
- `SummaryCard` - Summary metric card with icon
- `CircularProgress` - Circular progress indicator
- `ProgressBar` - Linear progress bar

### Charts
- `CoverageLineChart` - Trend line chart
- `ModuleBarChart` - Module comparison bar chart
- `CoveragePieChart` - Coverage distribution pie chart

### Tables & Lists
- `ModulesTable` - Sortable module table with search

### Code View
- `CodeViewer` - Line-by-line code coverage display

### UI Utilities
- `ErrorDisplay` - Error message display
- `Skeletons` - Loading skeleton components
  - `SkeletonCard`
  - `SkeletonTable`
  - `SkeletonChart`
  - `TableRowSkeleton`

## Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:8080/api
```

### Vite Config

The `vite.config.ts` includes a proxy configuration for API calls during development.

### Tailwind Config

Customize theme in `tailwind.config.js`:
- Colors
- Animations
- Breakpoints
- etc.

## Performance Optimization

- Code splitting with React Router
- Lazy loading of components
- Memoized data transformations
- Optimized re-renders with hooks
- Production build optimization with Vite

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Support

For issues and feature requests, please open an issue in the repository.

## 🚀 **Quick Start with JaCoCo HTML Report**

### Option 1: Use JaCoCo HTML Report (No Backend Required)

The application can automatically parse your JaCoCo HTML report:

1. **Ensure JaCoCo report is generated:**
   ```bash
   mvn clean test jacoco:report
   ```

2. **Start the React app:**
   ```bash
   npm run dev
   ```

3. **The app will automatically:**
   - Try to connect to a backend API first
   - Fall back to parsing your JaCoCo HTML report at `http://localhost:63342/QAi/target/site/jacoco/index.html`
   - Use mock data if HTML parsing fails

### Option 2: Use Backend API

If you have a backend API, set the environment variable:

```bash
REACT_APP_API_URL=http://localhost:8080/api npm run dev
```

### Option 3: Force Mock Data

To use only mock data (for development):

Edit `src/services/api.ts` and change:
```typescript
export const coverageService = new CoverageService(); // Uses API/HTML fallback
```

To:
```typescript
import { mockCoverageService } from './mock';
export const coverageService = mockCoverageService; // Uses only mock data
```

## 📊 **JaCoCo HTML Report Integration**

The application automatically parses JaCoCo HTML reports with the following features:

- **Real Coverage Data**: Extracts actual coverage percentages from your report
- **Module/Package Data**: Parses package-level coverage statistics
- **Fallback Support**: Uses mock data if HTML parsing fails
- **CORS Handling**: Proxies requests to avoid cross-origin issues

### Expected JaCoCo HTML Structure

The parser looks for:
- Tables with class `coverage`
- Rows containing coverage metrics (Line, Branch, Method, Class)
- Package/module names and coverage percentages
- Links to detailed reports

### Troubleshooting JaCoCo Integration

1. **Report not found**: Ensure JaCoCo report is generated in `target/site/jacoco/`
2. **Parsing fails**: Check browser console for parsing errors
3. **CORS issues**: The app uses a proxy to avoid CORS problems
4. **Wrong data**: Verify your JaCoCo HTML report structure

## 🔧 **Development Commands**

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint

# Preview production build
npm run preview
```

## 📁 **Project Structure**

```
coverage-dashboard/
├── src/
│   ├── components/     # UI components (Navbar, Sidebar, Charts, etc.)
│   ├── pages/         # Page components (Dashboard, Modules, Reports)
│   ├── services/      # API service & JaCoCo HTML parser
│   ├── store/         # Zustand state management
│   ├── hooks/         # Custom React hooks
│   ├── types/         # TypeScript interfaces
│   └── App.tsx        # Main application
├── vite.config.ts     # Vite configuration with path aliases
├── tailwind.config.js # Tailwind CSS configuration
└── package.json       # Dependencies and scripts
```

## 🎯 **Features**

- ✅ **Dashboard**: Coverage summary with charts and metrics
- ✅ **Modules View**: Sortable table with search and filtering
- ✅ **Reports**: Module comparison and trend analysis
- ✅ **File Details**: Line-by-line code coverage visualization
- ✅ **JaCoCo Integration**: Automatic HTML report parsing
- ✅ **Dark Mode**: Full theme support
- ✅ **Responsive**: Works on all screen sizes
- ✅ **Error Handling**: Graceful fallbacks and error states
- ✅ **Loading States**: Skeleton loaders for better UX

## 🔗 **API Endpoints (Optional)**

If using a backend, implement these endpoints:

- `GET /api/coverage/summary` - Overall coverage metrics
- `GET /api/coverage/modules` - List of modules/packages
- `GET /api/coverage/class/{name}` - Class-level details
- `GET /api/coverage/trend` - Coverage trend data

## 🎨 **Customization**

### Styling
- Uses Tailwind CSS for styling
- Dark mode support with `dark:` prefixes
- Custom color scheme in `tailwind.config.js`

### Adding New Features
1. Create component in `src/components/`
2. Add to component exports in `src/components/index.ts`
3. Use in pages or other components

### State Management
- Uses Zustand for global state
- Store defined in `src/store/index.ts`
- Access with `useCoverageStore()` hook

## 🚀 **Production Deployment**

```bash
npm run build
```

Deploy the `dist/` folder to any static hosting service.

## 📞 **Support**

- Check browser console for errors
- Verify JaCoCo report exists and is accessible
- Ensure development server is running on port 5173
- Check network tab for failed requests

---

**Ready to visualize your JaCoCo coverage reports! 🎉**
