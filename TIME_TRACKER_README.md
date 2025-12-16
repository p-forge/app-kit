# Time Tracker MVP

A simple time tracking and reporting system for logging work time across different categories and subcategories.

## Overview

This MVP provides a minimal, functional time tracking system that allows users to:
- Log time entries with task descriptions, categories, subcategories, and durations
- Dynamically add new subcategories to existing categories
- Generate reports showing time aggregated by category and subcategory
- Filter reports by date range
- View and delete individual time entries

## Access

Navigate to: `http://localhost:3000/time-tracker`

**Note:** This MVP does not require authentication - anyone can access and use it.

## Features

### 1. Log Time Entries
- Simple form to enter time data
- Fields:
  - **Task Description**: Free text describing what you worked on
  - **Category**: Main work bucket (Client Projects, Thought Leadership, Business Development, Admin)
  - **Subcategory**: Specific type of work within the category
  - **Duration**: Hours worked (supports decimals, e.g., 2.5)
  - **Date**: Date when the work was done (defaults to today)

### 2. Category Management
- Pre-defined categories with subcategories:
  - **Client Projects**: Consulting, Implementation, Support
  - **Thought Leadership**: Articles, Speaking, Research
  - **Business Development**: Prospecting, Proposals, Networking
  - **Admin**: Email, Planning, Other
- Ability to add new subcategories on-the-fly while logging time

### 3. Reporting
- Generate reports for all time or filter by date range
- Summary showing:
  - Total hours across all entries
  - Hours per category
  - Hours per subcategory within each category
- List of all time entries with ability to delete

### 4. Data Storage
- Uses browser localStorage for persistence
- Data persists across page refreshes
- No backend required for this MVP

## Technical Implementation

### File Structure

```
lib/time-tracker/
  └── storage.ts                    # Data storage and report generation logic

components/time-tracker/
  ├── time-entry-form.tsx           # Form for logging time entries
  └── time-report.tsx               # Report generation and display

app/(marketing)/time-tracker/
  └── page.tsx                      # Main time tracker page
```

### Data Models

**TimeEntry:**
```typescript
{
  id: string;
  description: string;
  category: string;
  subcategory: string;
  duration: number;  // in hours
  date: string;      // ISO date string
  createdAt: string;
}
```

**Category:**
```typescript
{
  id: string;
  name: string;
  subcategories: string[];
}
```

## Usage Examples

### Example 1: Log a simple entry
1. Go to the "Log Time" tab
2. Enter: "Wrote article about database optimization"
3. Select Category: "Thought Leadership"
4. Select Subcategory: "Articles"
5. Enter Duration: 2.5 hours
6. Click "Log Time Entry"

### Example 2: Add a new subcategory
1. Select a category (e.g., "Client Projects")
2. Click "+ Add New Subcategory"
3. Enter the new subcategory name (e.g., "Discovery")
4. Click "Add"
5. The new subcategory is now available for selection

### Example 3: Generate a weekly report
1. Go to the "View Reports" tab
2. Set Start Date to beginning of the week
3. Set End Date to end of the week
4. Click "Generate Report"
5. View aggregated time by category and subcategory

## Scope

### IN SCOPE (Implemented)
✅ Text-based time entry input
✅ Predefined work categories with subcategories
✅ Dynamic subcategory creation
✅ Local storage (no database)
✅ Basic reporting with date filtering
✅ Manual entry of all fields
✅ Simple web UI without authentication
✅ Manual report generation
✅ Basic output display

### OUT OF SCOPE (Not Implemented)
❌ Voice input
❌ Automated context inference
❌ Desktop/calendar monitoring
❌ Reminders or notifications
❌ Project dependencies
❌ Revenue tracking
❌ Client sharing
❌ Excel import
❌ AI feedback
❌ Advanced visualization
❌ Authentication
❌ Real-time sync

## Development

### Running the app
```bash
npm run dev
```
Then navigate to `http://localhost:3000/time-tracker`

### Building for production
```bash
npm run build
```

### Testing the feature
1. Log several time entries with different categories and dates
2. Generate a report to see aggregated data
3. Test date filtering by setting start/end dates
4. Try adding new subcategories
5. Delete entries and regenerate reports

## Data Persistence

All data is stored in browser localStorage with these keys:
- `time-tracker-entries`: Array of all time entries
- `time-tracker-categories`: Array of categories with subcategories

To clear all data, open browser console and run:
```javascript
localStorage.removeItem('time-tracker-entries');
localStorage.removeItem('time-tracker-categories');
```

## Design

The time tracker follows the App Kit's minimal, Attio-inspired design:
- Clean, monochromatic color scheme
- Clear hierarchy through spacing and typography
- Mobile-responsive layout
- Dark mode compatible

## Future Enhancements

When ready to expand beyond MVP, consider:
- Export reports to CSV/PDF
- Visualizations (charts, graphs)
- Project templates and recurring tasks
- Time entry editing
- Bulk operations
- Backend database integration
- User authentication and multi-user support
- Automated time suggestions
- Integration with calendar/project management tools
