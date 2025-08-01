# redBus Mobile App Clone

A responsive HTML/CSS/JavaScript implementation of the redBus mobile app interface for booking bus tickets.

## Features

- **Responsive Design**: Optimized for mobile devices with a max-width of 414px
- **Interactive Elements**: 
  - Location swap functionality
  - Date selection (Today/Tomorrow)
  - Toggle switch for women-only booking
  - Navigation between different sections
- **Modern UI**: Clean design with proper spacing, shadows, and animations
- **Form Validation**: Basic input validation for search functionality
- **Real-time Updates**: Dynamic time display in status bar

## File Structure

```
redbusscreenshot/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality and interactions
└── README.md           # Project documentation
```

## How to Use

1. **Open the Application**:
   - Simply open `index.html` in any modern web browser
   - The app is designed to work best on mobile devices or with browser developer tools in mobile view

2. **Booking Process**:
   - Enter departure location in the "From" field
   - Enter destination in the "To" field
   - Use the swap button (↕️) to quickly switch locations
   - Select travel date using "Today" or "Tomo" buttons
   - Optionally enable "Booking for women" toggle
   - Click "Search buses" to proceed

3. **Navigation**:
   - Use the top navigation to switch between services (Bus, Train, Hotels, Metro)
   - Use the bottom navigation for app sections (Home, Bookings, Help, My Account)

## Interactive Features

### Form Interactions
- **Location Swap**: Click the circular swap button between From/To fields
- **Date Selection**: Click "Today" or "Tomo" buttons to select travel date
- **Women Booking**: Toggle the switch for women-only booking option
- **Search**: Click the red "Search buses" button to initiate search

### Navigation
- **Top Navigation**: Click on different service icons to switch between them
- **Bottom Navigation**: Click on different app sections
- **Active States**: Visual feedback for currently selected sections

### Keyboard Shortcuts
- **Ctrl/Cmd + Enter**: Trigger search
- **Escape**: Clear form inputs

## Styling Features

- **Color Scheme**: Red (#d32f2f) primary color matching redBus branding
- **Typography**: Modern system fonts for optimal readability
- **Shadows**: Subtle box shadows for depth and modern appearance
- **Animations**: Smooth transitions and hover effects
- **Responsive**: Adapts to different screen sizes

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Dependencies

- **Font Awesome 6.0.0**: For icons (loaded via CDN)
- **No other external dependencies required**

## Customization

You can easily customize the app by modifying:

- **Colors**: Update CSS variables in `styles.css`
- **Layout**: Adjust spacing and sizing in CSS
- **Functionality**: Modify JavaScript functions in `script.js`
- **Content**: Update text and placeholders in `index.html`

## Notes

- This is a frontend-only implementation for demonstration purposes
- No actual booking functionality is implemented
- The search function shows a simulated loading state
- All interactions are client-side only

## License

This project is for educational purposes. The redBus brand and design are property of their respective owners. 