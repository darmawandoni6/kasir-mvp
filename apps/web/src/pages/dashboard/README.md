# Dashboard Page

## Overview

Main analytics and overview page for the application dashboard. Aggregates user-facing metrics and provides navigation to key sections.

## Route Responsibilities

- Primary landing route: `/dashboard`
- Handles authentication-required access
- Loads user-specific dashboard data

## Orchestrator Responsibilities

### Data Fetching

```tsx
// Uses Zustand store for state management
const dashboardStore = useDashboardStore();
await dashboardStore.invalidate(); // Refetch dashboard data
```

### Error Handling

- Displays fallback UI when data is unavailable
- Traps API errors and shows user-friendly messages
- Handles loading states during initial mount

## Folder Structure

```
src/pages/dashboard/
├── Dashboard.tsx          # Main page component
├── DashboardSkeleton.tsx   # Loading skeleton UI
├── DashboardError.tsx     # Error boundary UI
└── useDashboardData.tsx   # Custom hook for data orchestration
```

## Accessibility

- Semantic HTML structure for screen readers
- Proper heading hierarchy (H1 for page title)
- Focus management for keyboard navigation
- Color contrast compliant with WCAG 2.1 AA

## Testing Expectations

```tsx
// Test data loading state
await render(<Dashboard />);
await waitFor(() => screen.getByRole('progressbar', { hidden: true }));

// Test error state
const errorQuery = { title: 'Error Boundary' };
await screen.findByRole('alert', { name: errorQuery.title });
```