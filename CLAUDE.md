# CLAUDE.md - AI Assistant Guidelines for test-app

## Project Overview

This is a **vanilla HTML/CSS/JavaScript web application** for a simple counter and an Israeli income calculator (מחשבון הכנסות). The application is designed for Hebrew-speaking users with RTL (right-to-left) support.

**Key Characteristics:**
- No build tools, frameworks, or dependencies
- Pure client-side code that runs directly in the browser
- Dark theme UI with green/red accent colors
- Hebrew language interface

## File Structure

```
test-app/
├── index.html      # Main HTML document (Hebrew, RTL)
├── styles.css      # All styling with CSS variables
├── app.js          # Application logic (counter + calculator)
├── .gitignore      # Git ignore configuration
└── CLAUDE.md       # This file
```

## Technology Stack

| Component | Technology |
|-----------|------------|
| Markup | HTML5 |
| Styling | CSS3 (Grid, Flexbox, Custom Properties) |
| Logic | Vanilla JavaScript (ES6+) |
| Build | None (direct browser execution) |
| Dependencies | None |

## Development Workflow

### Running the Application

Simply open `index.html` in any modern browser. No build step or server required.

```bash
# Option 1: Direct file open
open index.html

# Option 2: Use a simple HTTP server (optional)
python3 -m http.server 8000
# Then visit http://localhost:8000
```

### Making Changes

1. Edit the relevant file directly
2. Refresh the browser to see changes
3. No compilation or build step needed

## Code Architecture

### app.js Structure

The JavaScript file contains two separate modules:

1. **Counter Module** (lines 1-20)
   - Global state: `count` variable
   - Functions: `renderCounter()`
   - Handles increment, decrement, and reset operations

2. **Income Calculator Module** (lines 22-81)
   - Business logic for calculating monthly income
   - Two models: "split" (50/50) and "fixed" (daily costs)
   - Helper functions: `n(v)` for number conversion, `fmtILS(x)` for currency formatting
   - Main function: `calc()` performs calculations and updates UI

### CSS Variables (Theme)

```css
--bg: #0a0b0d         /* Dark background */
--accent: #7cb37a     /* Green accent (positive actions) */
--accent2: #d46a5a    /* Red accent (negative/reset actions) */
--text: #f4f5f7       /* Light text color */
--muted: #8b919e      /* Muted gray text */
--border: rgba(255,255,255,0.06)  /* Subtle borders */
```

## Coding Conventions

### JavaScript

- Use vanilla JavaScript (no frameworks/libraries)
- DOM elements retrieved via `getElementById()`
- Event listeners attached with `addEventListener()`
- Prefer arrow functions for callbacks
- Use `let` for mutable state, `const` for constants
- Keep utility functions concise (e.g., `n(v)`, `fmtILS(x)`)

### CSS

- Use CSS custom properties (variables) for theming
- BEM-adjacent naming: descriptive class names like `.counter-display`, `.kpi-label`
- Prefer CSS Grid and Flexbox for layout
- Use smooth transitions (0.15s) for hover effects
- Include `box-sizing: border-box` globally

### HTML

- Use semantic elements (`<section>`, proper heading hierarchy)
- Always include `<label>` elements for form inputs
- Maintain RTL support with `dir="rtl"` and `lang="he"`
- Keep structure clean and well-indented

## Important Patterns

### Number Handling

```javascript
// Safe number conversion - returns 0 for invalid values
function n(v) {
  const x = parseFloat(v);
  return Number.isFinite(x) ? x : 0;
}
```

### Currency Formatting

```javascript
// Format as Israeli Shekel (ILS)
function fmtILS(x) {
  return x.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' });
}
```

### Real-time Calculation

All input elements trigger recalculation on both `input` and `change` events for immediate feedback.

## Browser Support

- Requires modern browser with ES6+ support
- CSS Grid and Flexbox required
- No polyfills or transpilation needed

**Tested environments:**
- Modern Chrome, Firefox, Safari, Edge

## Common Tasks for AI Assistants

### Adding a New Feature

1. Add HTML elements to `index.html` inside the appropriate `<section>`
2. Add styles to `styles.css` following existing patterns
3. Add JavaScript logic to `app.js`, keeping modules separated
4. Ensure Hebrew text maintains RTL flow

### Modifying Calculations

The `calc()` function in `app.js` handles all income calculations. Business models are:
- `"split"` - 50% revenue split
- `"fixed"` - Fixed daily cost deduction

### Changing Theme Colors

Modify CSS variables at the top of `styles.css` in the `:root` selector.

### Adding New Input Fields

1. Add `<input>` with proper `<label>` in `index.html`
2. Get element reference in `app.js` using `getElementById()`
3. Add event listeners for `input` and `change` events
4. Update `calc()` function to use the new value

## Testing

No automated testing is configured. Manual testing procedure:

1. Open `index.html` in browser
2. Test counter: verify +1, -1, and reset work correctly
3. Test calculator: enter values and verify calculations
4. Test model toggle: switch between "split" and "fixed" models
5. Verify RTL layout displays correctly

## Deployment

The application is static and can be deployed to any static hosting:
- GitHub Pages
- Netlify
- Vercel
- Any web server serving static files

No build step required - just upload the files directly.
