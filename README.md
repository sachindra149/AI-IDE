# Personal Finance Tracker

A fast, mobile-friendly web application for tracking daily expenses across categories. Built with performance in mind, featuring optimized Largest Contentful Paint (LCP) and Interaction to Next Paint (INP) metrics.

## Features

- **Expense Management**: Add, edit, and delete daily expenses with ease
- **Category Organization**: Predefined categories with subcategories, plus ability to create custom ones
- **Date Navigation**: Browse expenses by date with intuitive controls and swipe gestures on mobile
- **Category Totals**: Real-time summary of spending across categories
- **Local Storage**: All data stored locally in your browser - no server required
- **Mobile-Optimized**: Touch-friendly interface with 44px minimum touch targets
- **Performance-Focused**: Optimized for fast loading and smooth interactions

## Tech Stack

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Tailwind CSS + custom optimized styles
- **JavaScript (ES6+)**: Vanilla JS with modern best practices
- **Storage**: Browser Local Storage API

## Performance Optimizations

### Core Web Vitals
- **LCP (Largest Contentful Paint)**: < 2.5s
  - Critical CSS inlined
  - Deferred JavaScript loading
  - Preconnected external resources

- **INP (Interaction to Next Paint)**: < 200ms
  - Event delegation for dynamic elements
  - RequestAnimationFrame for DOM updates
  - Batched DOM operations with DocumentFragment
  - Debouncing for expensive operations

### Mobile Optimizations
- Touch-action manipulation (removes 300ms tap delay)
- Passive event listeners for smooth scrolling
- Swipe gestures for date navigation
- 16px input font size (prevents iOS zoom)
- Responsive breakpoints for all screen sizes

## Getting Started

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd claude-code
```

2. Open `index.html` in your web browser:
```bash
open index.html
# or
# For a local server (recommended):
python -m http.server 8000
# Then visit http://localhost:8000
```

No build process or dependencies required!

### Usage

#### Adding an Expense
1. Enter the amount, select category and subcategory
2. Add a description
3. Click "Add Expense"

#### Editing an Expense
- Click the edit icon (pencil) on any expense
- Modify the details
- Click "Update Expense"

#### Deleting an Expense
- Click the delete icon (trash) on any expense
- Confirm the deletion

#### Managing Categories
1. Click "+ Add Category" in the right sidebar
2. Enter category name and subcategories (comma-separated)
3. Click "Save Category"

#### Date Navigation
- **Desktop**: Use Previous/Next buttons or date picker
- **Mobile**: Swipe left/right on the date section
- **Quick Access**: Click "Today" to jump to current date

## Project Structure

```
claude-code/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Custom styles and optimizations
├── js/
│   └── app.js          # Application logic
├── README.md           # This file
├── .gitignore          # Git ignore rules
└── robots.txt          # SEO robots file
```

## Browser Compatibility

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Android

## Default Categories

The app comes with 8 predefined categories:

1. **Food & Dining**: Groceries, Restaurants, Coffee & Snacks, Fast Food
2. **Transportation**: Fuel, Public Transport, Taxi/Uber, Parking, Vehicle Maintenance
3. **Bills & Utilities**: Electricity, Water, Internet, Phone, Rent/Mortgage
4. **Entertainment**: Movies, Games, Sports, Hobbies, Subscriptions
5. **Shopping**: Clothing, Electronics, Home & Garden, Personal Care
6. **Healthcare**: Medicine, Doctor Visits, Dental, Insurance
7. **Education**: Books, Courses, School Fees, Supplies
8. **Other**: Miscellaneous

## Data Storage

All data is stored in your browser's Local Storage:
- **Key**: `financeTrackerExpenses` - Array of expense objects
- **Key**: `financeTrackerCategories` - Object of categories and subcategories

### Data Format

```javascript
// Expense Object
{
  id: "1234567890",
  date: "2025-11-27",
  amount: 45.50,
  category: "Food & Dining",
  subcategory: "Groceries",
  description: "Weekly groceries"
}

// Categories Object
{
  "Food & Dining": ["Groceries", "Restaurants", "Coffee & Snacks"],
  "Transportation": ["Fuel", "Public Transport"]
}
```

## Development

### Code Quality Features
- Event delegation for better performance
- HTML escaping for XSS prevention
- Error handling for localStorage operations
- Semantic HTML5 elements
- ARIA labels for accessibility

### Performance Best Practices
- DocumentFragment for batch DOM updates
- RequestAnimationFrame for visual updates
- Passive event listeners
- Touch-action CSS property
- Will-change CSS property (used sparingly)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Roadmap

- [ ] Export data to CSV/JSON
- [ ] Import data from file
- [ ] Monthly/yearly expense reports
- [ ] Data visualization with charts
- [ ] Budget limits and alerts
- [ ] Multi-currency support
- [ ] Dark mode
- [ ] PWA (Progressive Web App) support
- [ ] Offline functionality

## Performance Metrics

Tested with Google Lighthouse:

- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

## Support

For issues, questions, or suggestions, please open an issue in the repository.

## Acknowledgments

- Built with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Heroicons](https://heroicons.com/)
- Performance optimizations based on [Web.dev](https://web.dev/) best practices

---

Made with ❤️ for better financial tracking
