# Nurse Sleep Management App - MVP Documentation

## Overview

This is a proof-of-concept MVP for a nurse sleep management app focused on manual sleep tracking and educational resources for night shift nurses.

## Features Implemented

### 1. Sleep Diary Input Form
- **Location**: `/sleep` page
- **Features**:
  - Date selection (defaults to today)
  - Bedtime input (time picker)
  - Wake-up time input (time picker)
  - Sleep quality rating (1-5 scale with slider)
  - Sleep factor selection (stress, noise, caffeine, exercise, alcohol, screen time)
  - Daily notes (free text area)
  - Form validation and submission to local storage

### 2. Summary Dashboard
- **Location**: `/sleep` page (main view)
- **Features**:
  - Quick stats cards:
    - Average hours slept (last 7 days)
    - Average sleep quality (last 7 days)
    - Number of entries logged
  - Visual charts:
    - Hours slept per night (bar chart)
    - Sleep quality ratings (color-coded bar chart)
  - Manual refresh button to update data

### 3. Educational Content Modules
- **Modules**:
  1. Sleep Hygiene for Night Shift Nurses
  2. Managing Flip-Flop Sleep Schedules
  3. Understanding Fatigue Risks in Healthcare
- **Features**:
  - Click to read full content in modal
  - Markdown-formatted educational content
  - Mobile-responsive modal view

### 4. Smart Recommendations
- **Logic**: If average sleep quality < 3, recommend relevant educational module
- **Display**: Yellow alert card with recommended module
- **Action**: One-click to read recommended content

### 5. Data Storage
- **Method**: Browser localStorage
- **Structure**: JSON array of sleep entries
- **Persistence**: Data persists across browser sessions
- **Scope**: Single user (no authentication required)

## Technical Architecture

### File Structure
```
lib/sleep-tracker/
├── types.ts           # TypeScript interfaces
├── storage.ts         # Local storage utilities
└── education.ts       # Educational content & recommendation logic

components/
├── sleep-diary-form.tsx   # Sleep entry form
└── sleep-chart.tsx        # SVG-based chart component

app/(protected)/sleep/
└── page.tsx              # Main sleep tracker page
```

### Key Components

#### Storage Utilities (`lib/sleep-tracker/storage.ts`)
- `saveSleepEntry()` - Save or update sleep entry
- `getSleepEntries()` - Get all entries sorted by date
- `getRecentSleepEntries(days)` - Get entries from last N days
- `calculateHoursSlept()` - Calculate sleep duration with midnight crossing support

#### Chart Component (`components/sleep-chart.tsx`)
- SVG-based visualization (no external charting library)
- Supports both hours and quality data
- Color-coded quality ratings (red/orange/green)
- Responsive design with horizontal scrolling

#### Educational Module System (`lib/sleep-tracker/education.ts`)
- Static content modules with markdown formatting
- Recommendation algorithm based on sleep quality
- Modal display system

## Usage Instructions

### For Users

1. **Navigate to Sleep Tracker**
   - Log in to dashboard
   - Click "Sleep Tracker" card

2. **Log Sleep Entry**
   - Scroll down to "Sleep Diary Entry" form
   - Fill in date, bedtime, and wake-up time
   - Rate your sleep quality (1-5)
   - Select factors that affected your sleep
   - Add optional notes
   - Click "Save Sleep Entry"

3. **View Sleep Data**
   - Charts automatically update after saving entry
   - Click refresh button to manually reload data
   - View average stats in top cards

4. **Read Educational Content**
   - Check for recommendations if sleep quality is low
   - Click any educational module card to read
   - Close modal by clicking X or outside modal

### For Developers

**Start Development Server:**
```bash
npm install
npm run dev
```

**Access Sleep Tracker:**
- URL: `http://localhost:3000/sleep`
- No authentication required (bypassed in MVP)

**Test Data Entry:**
1. Fill out sleep diary form
2. Open browser DevTools > Application > Local Storage
3. Look for `nurse-sleep-entries` key
4. Verify JSON data structure

**Build for Production:**
```bash
npm run build
```

## Data Structure

### SleepEntry
```typescript
{
  id: string;              // Unique ID: "YYYY-MM-DD-timestamp"
  date: string;            // ISO date: "YYYY-MM-DD"
  bedtime: string;         // ISO datetime: "YYYY-MM-DDTHH:mm:ss"
  wakeTime: string;        // ISO datetime: "YYYY-MM-DDTHH:mm:ss"
  quality: number;         // 1-5 scale
  notes: string;           // Free text
  factors: SleepFactor[];  // Array of factor enums
}
```

### SleepFactor
```typescript
'stress' | 'noise' | 'caffeine' | 'exercise' | 'alcohol' | 'screen_time'
```

## Out of Scope (Future Enhancements)

The following features are intentionally NOT included in this MVP:

- Wearable device integration
- Automatic sleep data collection
- Complex fatigue risk management
- Real-time sync / multi-user support
- Guided meditation or exercise routines
- Detailed reporting beyond simple charts
- External API calls
- Real authentication system
- Database backend
- Advanced error handling UI
- Export/import functionality
- Notifications or reminders

## Known Limitations

1. **Data Loss Risk**: Data stored in localStorage can be cleared by browser
2. **Single User**: No user profiles or data separation
3. **No Data Export**: Cannot export data for analysis
4. **Basic Charts**: Simple SVG charts, not interactive
5. **Midnight Crossing**: Sleep calculation assumes wake time is after bedtime (handles one midnight crossing)
6. **Mobile Optimization**: Basic responsive design, could be improved
7. **No Data Validation**: Minimal validation on time entries

## Testing Checklist

- [x] Form submission saves to localStorage
- [x] Charts display correctly with 1-7 entries
- [x] Hours calculation works with midnight crossing
- [x] Quality color coding (red < 3, orange = 3, green > 3)
- [x] Recommendation appears when avg quality < 3
- [x] Educational modules open in modal
- [x] Refresh button updates data
- [x] Mobile responsive layout
- [x] Dark mode compatibility
- [x] Build succeeds without errors

## Quick Start Guide

**To see the app in action:**

1. Start dev server: `npm run dev`
2. Navigate to: `http://localhost:3000/sleep`
3. Add a few test entries with varying quality ratings
4. Observe charts updating
5. Try adding entry with quality < 3 to see recommendation
6. Click educational module cards to read content

## Performance Notes

- **Bundle Size**: Minimal - no heavy charting libraries
- **Load Time**: Fast - all data in localStorage
- **Rendering**: Client-side only, no server calls
- **Data Limit**: Practical limit ~1000 entries in localStorage

## Browser Compatibility

- Chrome/Edge: ✓ Fully supported
- Firefox: ✓ Fully supported
- Safari: ✓ Fully supported
- Mobile browsers: ✓ Supported with responsive design

## Development Notes

- Built with Next.js 16 App Router
- Uses shadcn/ui components
- TypeScript for type safety
- Tailwind CSS for styling
- No external charting library (custom SVG)
- Client-side only (no API routes needed)

---

**MVP Status**: ✅ Complete and functional
**Build Status**: ✅ Passes production build
**Ready for Demo**: ✅ Yes
