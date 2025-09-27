# FitQuest - Gamified Fitness App

A modern, responsive fitness application built with HTML5, CSS3, and JavaScript. Features gamification elements, progress tracking, and beautiful animations to motivate users in their fitness journey.

## 🚀 Features

### Core Functionality
- **User Progress Tracking**: XP system, level progression, and streak tracking
- **Exercise Management**: Complete exercises to earn XP and unlock achievements
- **Achievement System**: 10+ unlockable badges with progress tracking
- **Data Persistence**: All user data stored in localStorage
- **Responsive Design**: Mobile-first approach with desktop optimization

### UI/UX Enhancements
- **Gradient Hero Cards**: Beautiful gradient headers with animated backgrounds
- **Animated Progress Bars**: Smooth progress animations with shimmer effects
- **Micro-interactions**: Hover effects, button animations, and card transitions
- **Success Animations**: Confetti effects and XP gain animations
- **Mobile Navigation**: Bottom navigation bar for mobile devices
- **Level Badges**: Bronze, Silver, and Gold level indicators with colored rings

### Technical Features
- **CSS Variables**: Comprehensive theme system with dark mode support
- **Chart.js Integration**: Weekly activity and exercise distribution charts
- **Canvas Confetti**: Celebration animations for achievements and completions
- **Responsive Grid Layouts**: Adaptive layouts for all screen sizes
- **Accessibility**: Semantic HTML, keyboard navigation, and ARIA labels

## 📁 Project Structure

```
fitquest/
├── index.html              # Home page with hero section and progress
├── workout.html            # Exercise selection and completion
├── achievements.html       # Achievement badges and progress
├── profile.html           # User profile with charts and stats
├── styles.css             # Main stylesheet with CSS variables
├── js/
│   ├── app.js             # Main application logic
│   ├── user.js            # User management and data
│   └── storage.js         # LocalStorage utilities
└── README.md              # This file
```

## 🛠️ Setup Instructions

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs as static files

### Installation Steps

1. **Download/Clone the Project**
   ```bash
   # If using git
   git clone <repository-url>
   cd fitquest
   ```

2. **Open the Application**
   - Simply open `index.html` in your web browser
   - Or use a local server for development:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Start Using the App**
   - Navigate to the application in your browser
   - Begin by completing exercises to earn XP
   - Track your progress and unlock achievements

## 🎨 Customization

### Theme Colors
Edit CSS variables in `styles.css` to customize the appearance:

```css
:root {
    --primary: #6366f1;        /* Main brand color */
    --accent: #f59e0b;          /* Accent color */
    --success: #10b981;         /* Success states */
    --danger: #ef4444;          /* Error states */
    /* ... more variables */
}
```

### Adding New Exercises
Edit the exercises in `workout.html`:

```html
<div class="exercise-card card" data-exercise="new-exercise">
    <div class="exercise-icon">
        <i class="fas fa-icon-name"></i>
    </div>
    <div class="exercise-content">
        <h3 class="h4">Exercise Name</h3>
        <p class="text">Exercise description</p>
        <div class="exercise-stats">
            <span><i class="fas fa-fire"></i> 25 calories</span>
            <span><i class="fas fa-clock"></i> 5 minutes</span>
        </div>
        <button class="btn btn-complete exercise-btn" onclick="completeExercise('Exercise Name', 25, 5)">
            <i class="fas fa-check"></i> Complete
        </button>
    </div>
</div>
```

### Adding New Achievements
Add achievement definitions in `achievements.html`:

```javascript
function getAchievementDefinitions() {
    return [
        // ... existing achievements
        { id: 'new-achievement', target: 10, type: 'exercises' }
    ];
}
```

## 📱 Responsive Design

The app is built with a mobile-first approach:

- **Mobile (< 768px)**: Bottom navigation, single column layouts
- **Tablet (768px - 1024px)**: Two-column grids, larger touch targets
- **Desktop (> 1024px)**: Multi-column layouts, hover effects

## 🎯 Key Components

### CSS Variables System
- Comprehensive theme system with consistent spacing
- Dark mode support with `[data-theme="dark"]`
- Responsive breakpoints and z-index management

### JavaScript Architecture
- **FitQuestApp**: Main application class
- **UserManager**: User data and progression logic
- **StorageManager**: LocalStorage utilities and data persistence

### Animation System
- CSS keyframe animations for micro-interactions
- Canvas-confetti for celebration effects
- Smooth transitions and hover states

## 🔧 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📊 Data Storage

All user data is stored in browser localStorage:
- User profile and stats
- Exercise history
- Achievement progress
- Settings and preferences

## 🎨 Design System

### Color Palette
- **Primary**: Indigo (#6366f1)
- **Accent**: Amber (#f59e0b)
- **Success**: Emerald (#10b981)
- **Warning**: Amber (#f59e0b)
- **Danger**: Red (#ef4444)

### Typography
- **Font Family**: Inter, system fonts
- **Scale**: Responsive font sizes using CSS variables
- **Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold)

### Spacing
- **Scale**: 0.25rem to 3rem (4px to 48px)
- **Consistent**: Using CSS custom properties
- **Responsive**: Adaptive spacing for different screen sizes

## 🚀 Performance

- **Lightweight**: No heavy frameworks, pure CSS/JS
- **Fast Loading**: Optimized assets and minimal dependencies
- **Smooth Animations**: Hardware-accelerated CSS transitions
- **Efficient Storage**: Minimal localStorage usage

## 🔒 Privacy

- **Local Storage Only**: No data sent to external servers
- **User Control**: Full control over data export/import
- **Transparent**: Open source code for full transparency

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🎉 Acknowledgments

- **Font Awesome**: Icons
- **Chart.js**: Data visualization
- **Canvas Confetti**: Celebration animations
- **Inter Font**: Typography

---

**Built with 💪 for fitness enthusiasts!**

Start your fitness journey today and unlock your potential with FitQuest!