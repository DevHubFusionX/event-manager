# EventHub - Simple Event Management System

A minimal event management system following the basic flow requirements.

## Features

### 🎯 Roles
- **Organizer** → Creates & manages events
- **Attendee** → Views & registers for events  
- **Admin** → Manages users and events (hidden access)

### 🔗 Basic Flow

1. **Authentication**: Users sign up/login with role selection
2. **Organizer Flow**: Create events, view attendees, cancel events
3. **Attendee Flow**: Browse events, register for events, view registered events
4. **Admin Flow**: Manage all users and events

### 📂 Database Collections

- **users**: `{ name, email, password, role }`
- **events**: `{ title, description, date, time, location, capacity, category, organizerId, status }`
- **registrations**: `{ eventId, attendeeId, timestamp }`

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create admin user:
```bash
npm run seed-admin
```

3. Start the server:
```bash
npm start
```

4. Open browser to `http://localhost:3000`

## Default Admin Access
- Email: `admin@eventhub.com`
- Password: `admin123`

## File Structure
```
├── models/
│   ├── User.js
│   ├── Event.js
│   └── Registration.js
├── routes/
│   ├── auth.js
│   ├── events.js
│   └── admin.js
├── config/
│   └── database.js
├── login.html
├── organizer.html
├── attendee.html
├── admin.html
├── server.js
└── seed-admin.js
```

All unnecessary files and complex features have been removed to keep only the essential functionality.