# Dynamic Tab Navigation - Implementation Guide

## Overview
This React Native application implements a dynamic internal page navigation system that adjusts the number of tabs based on API response data. Each tab displays a list of matches with detailed information.

## Features

### ✅ Dynamic Tab Generation
- Tabs are automatically created based on the API response array length
- Each tab represents a pair (e.g., "You & Sohini", "You & Rohini")
- Smooth horizontal scrolling for multiple tabs

### ✅ Match List Display
- Each match shows:
  - Profile picture
  - Pair names
  - Last message preview
  - Time since last message (formatted as "Xh ago" or "Xd ago")
  - Unread message count badge
  - "New" indicator badge

### ✅ Visual Indicators
- Active tab highlighting
- Unread count badges on tabs
- Red dot indicator for new matches
- Clean, modern UI design

## Project Structure

```
DynamicTabs/
├── src/
│   ├── components/
│   │   └── MatchListItem.js      # Individual match card component
│   └── screens/
│       └── DynamicTabScreen.js   # Main screen with dynamic tabs
├── App.js                         # Root component
└── package.json
```

## Component Details

### 1. DynamicTabScreen (`src/screens/DynamicTabScreen.js`)
Main screen component that:
- Fetches data from API (currently using mock data)
- Dynamically renders tabs based on data
- Manages active tab state
- Displays matches for the selected tab
- Shows loading and empty states

### 2. MatchListItem (`src/components/MatchListItem.js`)
Reusable component for each match that displays:
- Profile image with fallback
- Pair match names
- Last message text (truncated)
- Formatted timestamp
- Unread count badge
- New match indicator

## How It Works

### Data Flow
1. **API Response Structure:**
```javascript
[
  {
    "pair": "You & Sohini",
    "Matches": [
      {
        "PairMatch": "Nakul & Nitin",
        "Picture": "https://...",
        "LastText": "Hey Girls 8PM...",
        "LastTime": "1682408122",
        "Unread": "2",
        "New": "true"
      }
    ]
  }
]
```

2. **Dynamic Tab Creation:**
   - Array length determines number of tabs
   - Each object's `pair` property becomes a tab label
   - Tabs automatically scroll horizontally if they exceed screen width

3. **Content Display:**
   - Selecting a tab displays its `Matches` array
   - Each match is rendered using the `MatchListItem` component
   - Empty states handled gracefully

## Running the Application

### Prerequisites
- Node.js (v20.11.1 or higher recommended)
- Expo CLI
- iOS Simulator or Android Emulator (or Expo Go app)

### Installation & Running

1. **Navigate to project directory:**
```bash
cd DynamicTabs
```

2. **Install dependencies (if not already done):**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

4. **Run on specific platform:**
```bash
# For Android
npm run android

# For iOS (macOS only)
npm run ios

# For Web
npm run web
```

## Integrating Your Real API

To connect to your actual API, modify the `fetchData` function in `DynamicTabScreen.js`:

```javascript
const fetchData = async () => {
  try {
    setLoading(true);
    
    // Replace with your actual API endpoint
    const response = await fetch('YOUR_API_ENDPOINT_HERE');
    const data = await response.json();
    
    setTabData(data);
    setLoading(false);
  } catch (error) {
    console.error('Error fetching data:', error);
    setLoading(false);
  }
};
```

## Customization Options

### Styling
- All styles are in StyleSheet objects within each component
- Colors, spacing, and sizes can be easily modified
- Main accent color: `#FF6B6B` (pink-red)

### Time Formatting
The `formatTime` function in `MatchListItem.js` can be customized:
```javascript
const formatTime = (timestamp) => {
  // Customize time display logic here
};
```

### Tab Behavior
- Scroll behavior: Controlled in `ScrollView` props
- Active tab indicator: Modify `activeTabButton` style
- Badge display: Controlled in `renderTabButton` function

## Key Features Implemented

✅ Dynamic tab creation from API data  
✅ Responsive horizontal scrolling tabs  
✅ Match list with image, text, and metadata  
✅ Unread message badges  
✅ New match indicators  
✅ Time formatting (relative time display)  
✅ Loading states  
✅ Empty states  
✅ Clean, modern UI design  
✅ Fully functional with mock data  
✅ Ready for API integration  

## Next Steps (Optional Enhancements)

- Add pull-to-refresh functionality
- Implement search/filter for matches
- Add navigation to individual chat screens
- Implement infinite scroll/pagination
- Add animations for tab transitions
- Dark mode support
- Push notification integration

## Notes

- The app uses Expo for easy cross-platform development
- Images have fallback handling for broken URLs
- All timestamps are Unix timestamps (seconds since epoch)
- The app handles various screen sizes responsively
