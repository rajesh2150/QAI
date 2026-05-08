# Frontend Setup Guide

## Quick Start

### Prerequisites
- Node.js 16+ and npm 7+
- Git

### Installation Steps

1. **Clone and navigate to the project:**
```bash
cd coverage-dashboard
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment (optional):**
```bash
cp .env.example .env
```

Edit `.env` to point to your backend API:
```env
REACT_APP_API_URL=http://localhost:8080/api
```

4. **Start development server:**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Create optimized production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint checks

## Development

### Using Mock Data

To test the application without a backend, you can use mock data:

**In `src/services/api.ts`, replace the coverageService export:**

```typescript
// During development, use mock service
export const coverageService = mockCoverageService;

// For production, use real API
// export const coverageService = new CoverageService();
```

### Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── Navbar.tsx
│   ├── Sidebar.tsx
│   ├── SummaryCard.tsx
│   ├── ProgressBar.tsx
│   ├── CircularProgress.tsx
│   ├── CoverageLineChart.tsx
│   ├── ModuleBarChart.tsx
│   ├── CoveragePieChart.tsx
│   ├── ModulesTable.tsx
│   ├── CodeViewer.tsx
│   ├── ErrorDisplay.tsx
│   ├── Skeletons.tsx
│   └── index.ts
├── pages/            # Page components
│   ├── Dashboard.tsx
│   ├── Modules.tsx
│   ├── Reports.tsx
│   ├── FileDetails.tsx
│   └── index.ts
├── services/         # API client
│   ├── api.ts       # Axios instance and API calls
│   ├── mock.ts      # Mock data for development
│   └── index.ts
├── store/            # Zustand state management
│   └── index.ts
├── hooks/            # Custom React hooks
│   ��── useCoverage.ts
│   └── index.ts
├── types/            # TypeScript interfaces
│   └── index.ts
├── App.tsx           # Main app with routing
├── main.tsx          # React entry point
└── index.css         # Global Tailwind styles
```

### Adding New Features

1. **Create new component in `src/components/`**
2. **Export from `src/components/index.ts`**
3. **Use in pages or other components**
4. **Create custom hook if needed in `src/hooks/`**
5. **Add types in `src/types/index.ts`**

### Styling

The project uses Tailwind CSS with:
- Dark mode support (`dark:` prefix)
- Custom colors and animations
- Responsive design classes (sm, md, lg, xl, 2xl)

### State Management

Global state is managed with Zustand in `src/store/index.ts`:
- `isDarkMode` - Toggle dark mode
- `loading` - Loading state
- `error` - Error messages
- `summary` - Coverage summary
- `modules` - Module list
- `selectedModule` - Current module

### Data Fetching

Custom hooks handle data fetching:
- `useCoverageSummary()` - Fetch summary data
- `useModules()` - Fetch modules list
- `useCoverageTrend()` - Fetch trend data

These hooks integrate with the store and handle loading/error states.

## Testing

### Manual Testing Checklist

- [ ] Dashboard loads with mock data
- [ ] Dark mode toggle works
- [ ] Navigation between pages works
- [ ] Modules table searches and sorts
- [ ] Charts render correctly
- [ ] Code viewer shows with line numbers
- [ ] Error states display properly
- [ ] Loading skeletons appear during fetch
- [ ] Responsive design on mobile

### Testing with Backend

1. Ensure backend is running on configured URL
2. Update `.env` with correct API URL
3. Backend must implement the API endpoints
4. Test each endpoints responds with correct format

## Production Build

```bash
npm run build
```

Output will be in `dist/` directory.

### Deployment

The built application can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Docker container
- Any static hosting service

### Environment Variables for Production

```env
REACT_APP_API_URL=https://api.example.com
```

## Troubleshooting

### Port 5173 already in use
```bash
# Use different port
npm run dev -- --port 3000
```

### API calls not working
1. Check CORS settings on backend
2. Verify API URL in `.env`
3. Check network tab in DevTools
4. Use mock data to isolate frontend issues

### Dark mode not persisting
- Check browser localStorage
- Clear cache and reload

### Charts not rendering
- Check console for errors
- Verify data format matches expected schema
- Check Recharts documentation

### Build errors
1. Run `npm install` again
2. Delete `node_modules` and `package-lock.json`
3. Run `npm install` and `npm run build`

## Browser DevTools Tips

1. **React DevTools** - Install React DevTools browser extension
2. **Network Tab** - Monitor API calls
3. **Storage** - Check localStorage for state
4. **Console** - Check for errors

## Performance Optimization

- Components are already optimized with React hooks
- Recharts charts are responsive and optimized
- Zustand minimizes re-renders
- CSS is minified by Tailwind in production

## Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Recharts Documentation](https://recharts.org)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Zustand Documentation](https://github.com/pmndrs/zustand)

## Support

For issues and questions:
1. Check the README.md for API endpoint definitions
2. Review example response formats in mock.ts
3. Check browser console for errors
4. Review network tab for API responses

## Notes

- The application is fully responsive
- All components support dark mode
- Error handling is built-in
- Loading states improve UX
- Components are reusable and well-structured

