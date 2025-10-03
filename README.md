# Cyber-Fraud Hotspot Prediction Dashboard

A comprehensive full-stack portal for coordinating cyber-fraud prevention efforts across Law Enforcement Agencies (LEA), Financial Institutions (FI), and the Indian Cyber Crime Coordination Centre (I4C).

## Features

### Role-Based Authentication
- **LEA (Law Enforcement Agencies)**: Access to hotspot alerts, case assignment, and intervention tracking
- **FI (Financial Institutions)**: Monitor suspicious transactions, block fraudulent activity, and view alerts
- **I4C (Admin)**: Global oversight, analytics, broadcasting capabilities, and inter-agency coordination

### Dashboard Capabilities

#### LEA Dashboard
- Real-time fraud hotspot monitoring
- Interactive heatmap with geographic visualization
- Team deployment and intervention tracking
- Filterable alerts by severity and location
- Performance metrics and response times

#### FI Dashboard
- High-risk ATM and branch monitoring
- Transaction blocking capabilities
- Fraud trend analysis with charts
- Funds protected tracking
- Response time metrics

#### I4C Dashboard
- National overview with comprehensive analytics
- Fraud distribution visualization by type and state
- Inter-agency broadcast system
- Performance metrics across all agencies
- Audit logs and activity tracking

### Key Components

1. **Interactive GIS Heatmap** (Leaflet)
   - Visual representation of fraud hotspots across India
   - Risk score visualization with color-coded markers
   - Detailed popup information for each hotspot
   - Filterable by location and severity

2. **Alert & Notification System**
   - Real-time alerts targeted by role
   - Priority-based notifications
   - Mark as read functionality
   - Filter by status and priority

3. **Reports & Analytics**
   - Historical trend analysis
   - Fraud type distribution charts
   - Export functionality (CSV/PDF)
   - Activity logs
   - Role-specific metrics

4. **Broadcast System** (I4C only)
   - Send notifications to multiple agencies
   - Priority level assignment
   - Target specific roles

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS
- **Charts**: Recharts
- **Maps**: Leaflet
- **Authentication**: JWT-based with bcrypt
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

### Demo Credentials

**LEA Officer:**
- Email: `lea@officer.com`
- Password: `password123`
- Role: LEA

**Financial Institution:**
- Email: `fi@bank.com`
- Password: `password123`
- Role: FI

**I4C Admin:**
- Email: `i4c@admin.com`
- Password: `password123`
- Role: I4C

## Project Structure

```
src/
├── components/
│   ├── dashboards/
│   │   ├── LEADashboard.tsx
│   │   ├── FIDashboard.tsx
│   │   └── I4CDashboard.tsx
│   ├── Alerts.tsx
│   ├── Heatmap.tsx
│   ├── HotspotsTable.tsx
│   ├── Layout.tsx
│   ├── Login.tsx
│   ├── Reports.tsx
│   ├── Sidebar.tsx
│   └── StatCard.tsx
├── context/
│   └── AuthContext.tsx
├── types/
│   └── index.ts
├── utils/
│   ├── auth.ts
│   └── mockData.ts
├── App.tsx
└── main.tsx
```

## Key Features Implemented

### Authentication & Authorization
- Secure login with role selection
- JWT token-based session management
- Role-based access control (RBAC)
- Protected routes and components

### Data Visualization
- Interactive maps with Leaflet
- Chart components using Recharts
- Real-time statistics and metrics
- Trend analysis over time periods

### User Interactions
- Deploy intervention teams (LEA)
- Block suspicious transactions (FI)
- Broadcast alerts to agencies (I4C)
- Export reports (CSV/PDF)
- Filter and search functionality

### Mock Data
- 8 diverse fraud hotspots across India
- Multiple fraud types (ATM Skimming, Phishing, UPI Fraud, etc.)
- Historical transaction data
- Intervention logs
- Alert notifications

## Future Enhancements

1. **Real-time Updates**: WebSocket integration for live alerts
2. **ML Integration**: Connect to Gemini API for fraud prediction
3. **Database**: Integrate with Supabase for persistent storage
4. **Email/SMS**: Integrate Twilio and Nodemailer for notifications
5. **Audit System**: Enhanced logging and tracking
6. **Case Management**: Full workflow for fraud case handling
7. **AI Chatbot**: Gemini-powered assistant for guidelines
8. **Mobile App**: React Native companion app

## Security Considerations

- Password hashing with bcrypt
- JWT token expiration
- Role-based access control
- No sensitive data in localStorage (only non-sensitive user info)
- HTTPS recommended for production

## License

This project is built for educational and demonstration purposes.

## Support

For issues or questions, please refer to the project documentation or contact the development team.
