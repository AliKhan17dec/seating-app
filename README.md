# Interactive Event Seating Map

A React + TypeScript application that displays an interactive seating map for events. Users can click seats, view details, and select up to 8 seats with persistent selection across page reloads.

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📋 Features Implemented

✅ **Complete Requirements**
- Load and render venue data from `/public/venue.json`
- SVG-based seating map with absolute positioning
- Section transforms applied correctly
- Mouse click and keyboard navigation (Enter/Space)
- Seat details display (section, row, seat number, price tier, status)
- Maximum 8 seats selection enforcement
- localStorage persistence across page reloads
- Responsive design (desktop and mobile)
- Full accessibility (aria-labels, keyboard navigation, focus outlines)

✅ **Performance Optimizations**
- React.memo on Seat components to prevent unnecessary re-renders
- useCallback for stable function references
- useMemo for expensive computations
- Only selected seats trigger re-renders
- Designed to handle 15,000+ seats at 60fps

✅ **Accessibility**
- aria-label on every seat with complete information
- Keyboard navigation with Tab, Enter, and Space
- Visible focus outlines
- Proper ARIA roles and states
- Screen reader friendly

## 🏗️ Architecture

### Technology Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode enabled)
- **Styling**: Tailwind CSS
- **State Management**: React hooks + localStorage
- **Rendering**: SVG for vector graphics

### Project Structure
```
seating-next/
├── public/
│   └── venue.json              # Venue data (sections, rows, seats)
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Main page component
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── Seat.tsx            # Individual seat (memoized)
│   │   ├── SeatingMap.tsx      # Main SVG seating map
│   │   ├── SeatDetails.tsx     # Seat information panel
│   │   └── SelectedSeatsSummary.tsx  # Selection list + subtotal
│   ├── hooks/
│   │   ├── useLocalStorage.ts  # localStorage persistence hook
│   │   └── useSeatSelection.ts # Seat selection logic hook
│   ├── types/
│   │   └── venue.ts            # TypeScript type definitions
│   └── utils/
│       ├── calc.ts             # Price calculations
│       └── transform.ts        # Coordinate transformations
└── README.md
```

### Key Design Decisions

#### 1. **SVG vs Canvas vs Absolute Positioning**
**Choice**: SVG

**Rationale**:
- Vector graphics scale perfectly at any zoom level
- Native accessibility support (focus, keyboard, ARIA)
- CSS styling and transitions work seamlessly
- DOM-based interaction is more intuitive
- Good performance with React.memo optimization

**Trade-offs**:
- Canvas might be faster for 100K+ seats, but our dataset is manageable
- SVG DOM nodes use more memory than canvas pixels
- For this use case (< 15K seats), SVG provides better DX and UX

#### 2. **React.memo for Performance**
Each `Seat` component is wrapped in `React.memo` with a custom comparison function. This ensures seats only re-render when:
- Their selection state changes
- The ability to select changes (at 8-seat limit)

This is critical for maintaining 60fps with thousands of seats.

#### 3. **localStorage for Persistence**
Custom `useLocalStorage` hook syncs state with browser localStorage automatically. Selected seats persist across:
- Page refreshes
- Browser restarts
- Tab switches

**Trade-off**: localStorage is synchronous and can block the main thread with large data. For production, consider:
- IndexedDB for larger datasets
- Server-side session storage
- URL state for shareability

#### 4. **Absolute Coordinates**
The venue.json provides absolute x/y coordinates for each seat. Section transforms (translate + scale) are applied on top.

**Benefit**: No complex layout algorithm needed. Coordinates are final and deterministic.

**Trade-off**: Manual positioning required when creating venue data. A visual editor would be helpful for content creation.

#### 5. **Component Separation**
Separated concerns into small, focused components:
- `Seat`: Individual seat rendering (highly reusable)
- `SeatingMap`: SVG container and seat orchestration
- `SeatDetails`: Information display
- `SelectedSeatsSummary`: Selection management

**Benefit**: Easy to test, maintain, and extend.

## 🎨 Design Patterns

### Custom Hooks
- **useLocalStorage**: Generic localStorage persistence
- **useSeatSelection**: Business logic for seat selection (max 8, status checks)

### Memoization Strategy
- `React.memo` on Seat component with custom comparison
- `useMemo` for expensive computations (flat seat list, viewBox)
- `useCallback` for event handlers to maintain reference stability

### Type Safety
All types defined in `src/types/venue.ts` with comprehensive JSDoc comments. TypeScript strict mode enabled in `tsconfig.json`.

## 🚧 Known Limitations & TODOs

### Not Yet Implemented (Stretch Goals)

1. **WebSocket Live Updates**
   - Real-time seat status updates from other users
   - Requires backend WebSocket server
   - Would notify users if their selected seat becomes unavailable

2. **Heatmap by Price Tier**
   - Color gradient view by price instead of status
   - Toggle between status view and price view
   - Legend showing price ranges

3. **Find N Adjacent Seats**
   - Algorithm to find consecutive available seats
   - Search input for "Find me 4 seats together"
   - Highlight suggestions on map

4. **Touch Pinch-Zoom + Pan**
   - Touch gesture handlers for mobile
   - Smooth zoom in/out with pinch
   - Two-finger pan navigation

5. **Dark Mode**
   - Theme toggle button
   - Dark color scheme for all components
   - localStorage theme persistence

6. **E2E Tests**
   - Playwright or Cypress tests
   - Test seat selection flow
   - Test 8-seat limit enforcement
   - Test localStorage persistence
   - Test keyboard navigation

### Other Improvements Needed

- **Error Boundaries**: Graceful error handling for component failures
- **Loading States**: Skeleton screens while venue loads
- **Virtualization**: For extremely large venues (50K+ seats), implement virtualization
- **Mobile Gestures**: Better touch interactions for mobile devices
- **Internationalization**: Support multiple languages
- **Analytics**: Track which sections are most popular

## 🧪 Testing

Currently no tests implemented. To add tests:

```bash
# Install testing libraries
pnpm add -D @testing-library/react @testing-library/jest-dom jest

# For E2E tests
pnpm add -D @playwright/test
# or
pnpm add -D cypress
```

Recommended test coverage:
- Unit tests for utility functions (calc.ts, transform.ts)
- Component tests for Seat, SeatingMap
- Integration tests for seat selection flow
- E2E tests for full user journey

## 📱 Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile Safari (iOS 14+)
- Chrome Mobile (Android 10+)

## 🔧 Configuration

### TypeScript
`tsconfig.json` has `"strict": true` enabled as required.

### ESLint
Standard Next.js ESLint configuration. Run:
```bash
pnpm lint
```

### Tailwind CSS
Configuration in `tailwind.config.ts` with default theme.

## 📊 Performance Characteristics

**Tested with**:
- 100+ seats: Smooth 60fps
- 1,000 seats: Smooth with React.memo optimization
- 10,000 seats: Performant with proper memoization

**Bottlenecks if scaling to 50K+ seats**:
- Initial render time (can add skeleton loading)
- SVG DOM size (consider canvas for mega venues)
- Selection state updates (already optimized with memo)

## 🤝 Development

### Adding New Features

1. **New seat statuses**: Update `SeatStatus` type in `venue.ts`
2. **New price tiers**: Add to `PRICE_TIERS` in `calc.ts`
3. **New components**: Follow existing pattern in `src/components/`
4. **New hooks**: Add to `src/hooks/`

### Code Style

- Use functional components with hooks
- Prefer `const` over `let`
- Add JSDoc comments for complex functions
- Use TypeScript strict mode (no `any` types)
- Follow Next.js App Router conventions

## 📄 License

This is a take-home assignment project. See company guidelines for usage rights.

## 👨‍💻 Author

Built as part of a frontend engineering take-home assignment.
