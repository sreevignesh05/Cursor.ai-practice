# 🥗 Nutrition Tracker - Food & Calorie Counter

A comprehensive Progressive Web App (PWA) for tracking daily nutrition, similar to HealthifyMe Premium. Monitor calories, macronutrients, micronutrients, and achieve your health goals with detailed food database and analytics.

## ✨ Features

### 🎯 Core Functionality
- **Food Search & Selection**: Comprehensive database with 15+ common foods across multiple categories
- **Daily Food Logging**: Track breakfast, lunch, dinner, and snacks with detailed nutrition breakdown
- **Nutrition Dashboard**: Visual analytics with charts and progress tracking
- **Macro & Micro Tracking**: Monitor calories, protein, carbs, fat, fiber, vitamins, and minerals
- **Goal-based Recommendations**: Personalized daily targets based on user profile

### 📊 Nutrition Analysis
- **Calorie Tracking**: Daily calorie consumption vs goals
- **Macronutrient Distribution**: Pie chart visualization of protein/carbs/fat breakdown
- **Micronutrient Monitoring**: Track 15+ vitamins and minerals with RDA comparisons
- **Progress Indicators**: Color-coded progress bars for all nutrients
- **Meal-wise Breakdown**: Detailed nutrition summary for each meal

### 📱 PWA Features
- **Installable**: Can be installed on mobile devices like a native app
- **Offline Support**: Service worker enables offline functionality
- **Mobile Responsive**: Optimized for all screen sizes
- **App-like Experience**: Standalone display mode with custom theme

### 🎨 Modern UI/UX
- **Material Design**: Clean, modern interface using Material-UI
- **Dark/Light Mode**: Automatic theme detection based on system preference
- **Intuitive Navigation**: Tab-based navigation with floating action button
- **Responsive Charts**: Interactive nutrition visualizations
- **Touch-friendly**: Optimized for mobile interactions

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nutrition-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open the app**
   - Navigate to `http://localhost:3000`
   - The app will automatically reload when you make changes

### Building for Production

1. **Create production build**
   ```bash
   npm run build
   ```

2. **Serve the build**
   ```bash
   npm install -g serve
   serve -s build -l 3000
   ```

### Installing as PWA

1. **On Desktop (Chrome/Edge)**:
   - Visit the app in your browser
   - Click the install icon in the address bar
   - Follow the installation prompts

2. **On Mobile**:
   - Open the app in your mobile browser
   - Tap "Add to Home Screen" (iOS Safari) or "Install App" (Android Chrome)
   - The app will appear on your home screen like a native app

## 🍎 Food Database

The app includes a comprehensive database with:

### Categories
- **Fruits**: Apple, Banana
- **Vegetables**: Broccoli, Spinach
- **Grains**: Brown Rice, Oats, Chapati
- **Proteins**: Chicken Breast, Salmon, Eggs
- **Dairy**: Whole Milk, Greek Yogurt
- **Nuts & Seeds**: Almonds
- **Legumes**: Moong Dal

### Nutrition Data
Each food item includes:
- **Macronutrients**: Calories, Protein, Carbs, Fat, Fiber, Sugar
- **Minerals**: Sodium, Potassium, Calcium, Iron, Magnesium, Phosphorus, Zinc
- **Vitamins**: A, C, D, E, K, B12, Folate
- **Serving Sizes**: Multiple common serving options for each food

## 🎯 User Experience

### Dashboard View
- **Today's Nutrition Summary**: Prominent calorie display with goal tracking
- **Macro Distribution**: Visual pie chart of calorie sources
- **Progress Tracking**: Color-coded progress bars for all nutrients
- **Micronutrient Analysis**: Detailed vitamin and mineral breakdown

### Food Log View
- **Meal Organization**: Foods grouped by breakfast, lunch, dinner, snacks
- **Quick Actions**: Easy food addition and removal
- **Detailed Breakdown**: Nutrition info for each food entry
- **Meal Summaries**: Aggregated nutrition per meal

### Add Food Flow
- **Smart Search**: Real-time food search with category filtering
- **Serving Selection**: Choose from common serving sizes
- **Quantity Adjustment**: Decimal precision for accurate tracking
- **Nutrition Preview**: See nutrition impact before adding

## 🔧 Technical Stack

### Frontend
- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Full type safety and better developer experience
- **Material-UI (MUI)**: Comprehensive component library
- **Recharts**: Interactive charts and data visualization

### PWA Features
- **Service Worker**: Offline functionality and caching
- **Web App Manifest**: App installation and metadata
- **Responsive Design**: Mobile-first approach

### Data Management
- **Local Storage**: Persistent daily food entries
- **State Management**: React hooks for application state
- **Real-time Calculations**: Dynamic nutrition computation

## 📈 Future Enhancements

### Planned Features
- **User Profiles**: Multiple user support with personalized goals
- **Historical Tracking**: Weekly/monthly nutrition trends
- **Recipe Database**: Common recipes with calculated nutrition
- **Barcode Scanner**: Quick food addition via barcode scanning
- **Export Functionality**: PDF reports and data export
- **Integration**: Fitness tracker and health app connectivity

### Technical Improvements
- **Backend Integration**: API for food database and user data
- **Advanced Analytics**: Machine learning for food recommendations
- **Social Features**: Sharing and community features
- **Notifications**: Daily reminders and goal achievements

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

For support, email support@nutritiontracker.app or create an issue in the GitHub repository.

---

**Built with ❤️ for healthier living** 🌱
