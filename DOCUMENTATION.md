# EventHub - Event Management System Documentation

## 📋 Project Overview

**EventHub** is a comprehensive web-based event management system that enables users to create, manage, and attend events. The platform supports three distinct user roles with tailored interfaces and functionality.

### 🎯 Core Purpose
- **Organizers**: Create and manage events, track attendees, view analytics
- **Attendees**: Browse events, register for events, manage registrations
- **Admins**: Oversee platform operations, manage users and events

## 🏗️ System Architecture

### Technology Stack
- **Backend**: Node.js with Express.js framework
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Authentication**: Session-based with localStorage
- **Styling**: Custom CSS with Google Fonts (Inter & Playfair Display)

### Project Structure
```
event-management-app/
├── models/                 # Database schemas
│   ├── User.js            # User model (name, email, password, role)
│   ├── Event.js           # Event model (title, description, date, etc.)
│   └── Registration.js    # Registration model (eventId, userId)
├── routes/                # API endpoints
│   ├── auth.js           # Authentication routes
│   ├── events.js         # Event management routes
│   └── admin.js          # Admin-specific routes
├── config/
│   └── database.js       # MongoDB connection configuration
├── css/                  # Stylesheets
├── js/                   # Client-side JavaScript
├── components/           # Reusable UI components
├── admin/               # Admin panel assets
├── index.html           # Landing page
├── login.html           # Authentication page
├── organizer.html       # Organizer dashboard
├── attendee.html        # Attendee interface
├── admin.html           # Admin panel
├── server.js            # Main server file
└── package.json         # Dependencies and scripts
```

## 🔐 User Roles & Permissions

### 1. **Attendee** (Default Role)
- Browse and search events
- Register for events
- View registered events
- Update profile information
- Cancel registrations

### 2. **Organizer**
- All attendee permissions
- Create new events
- Manage own events
- View event attendees
- Export attendee lists
- Cancel/delete events
- View analytics dashboard

### 3. **Admin** (Hidden Access)
- Full system access
- Manage all users
- Manage all events
- System-wide analytics
- User role management

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required),
  role: String (enum: ['admin', 'organizer', 'attendee'], default: 'attendee'),
  phone: String (optional),
  organization: String (optional),
  bio: String (optional)
}
```

### Events Collection
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  date: String (required),
  time: String (required),
  location: String (required),
  capacity: Number (required),
  category: String (required),
  organizerId: ObjectId (ref: 'User', required),
  status: String (enum: ['active', 'canceled'], default: 'active'),
  attendeeCount: Number (default: 0)
}
```

### Registrations Collection
```javascript
{
  _id: ObjectId,
  eventId: ObjectId (ref: 'Event', required),
  userId: ObjectId (ref: 'User', required),
  registrationDate: Date (default: Date.now)
}
```

## 🛠️ API Endpoints

### Authentication Routes (`/api/`)
- `POST /register` - User registration
- `POST /login` - User authentication
- `PUT /users/:id` - Update user profile

### Event Routes (`/api/events/`)
- `GET /` - Get all active events
- `POST /` - Create new event (organizer only)
- `GET /organizer/:organizerId` - Get events by organizer
- `POST /:eventId/register` - Register for event
- `GET /:eventId/attendees` - Get event attendees
- `GET /registered/:userId` - Get user's registered events
- `PUT /:eventId/cancel` - Cancel event
- `DELETE /:eventId` - Delete event

### Admin Routes (`/api/admin/`)
- User and event management endpoints
- System analytics endpoints

## 🎨 User Interface Design

### Design Philosophy
- **Elegant Minimalism**: Clean, sophisticated interface
- **Responsive Design**: Mobile-first approach
- **Dark/Light Theme**: User-selectable themes
- **Intuitive Navigation**: Role-based navigation patterns

### Key UI Components
- **Landing Page**: Hero section, featured events, how-it-works
- **Authentication**: Unified login/register with role selection
- **Dashboard**: Role-specific dashboards with analytics
- **Event Cards**: Consistent event display across interfaces
- **Modal System**: Event details and confirmations

## 🚀 Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Installation Steps
1. **Clone/Download Project**
   ```bash
   cd event-management-app
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create `.env` file:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/eventhub
   ```

4. **Create Admin User**
   ```bash
   npm run seed-admin
   ```

5. **Start Application**
   ```bash
   npm start
   # or for development
   npm run dev
   ```

6. **Access Application**
   - Open browser to `http://localhost:3000`
   - Default admin: `admin@eventhub.com` / `admin123`

## 🔄 Application Flow

### User Journey - Attendee
1. **Discovery**: Browse landing page and featured events
2. **Registration**: Sign up with attendee role
3. **Exploration**: Search and filter events
4. **Registration**: Register for interesting events
5. **Management**: View and manage registrations

### User Journey - Organizer
1. **Registration**: Sign up with organizer role
2. **Dashboard**: Access creator studio dashboard
3. **Creation**: Create new events with detailed information
4. **Management**: Monitor registrations and attendee lists
5. **Analytics**: View event performance metrics

### User Journey - Admin
1. **Access**: Direct login with admin credentials
2. **Overview**: System-wide dashboard and analytics
3. **Management**: User and event administration
4. **Monitoring**: Platform health and usage metrics

## 🔧 Key Features

### Event Management
- **Rich Event Creation**: Comprehensive event details
- **Category System**: Organized event classification
- **Capacity Management**: Automatic registration limits
- **Status Tracking**: Active/canceled event states

### User Experience
- **Responsive Design**: Works on all devices
- **Theme Support**: Light/dark mode toggle
- **Search & Filter**: Advanced event discovery
- **Real-time Updates**: Dynamic content loading

### Security & Data
- **Input Validation**: Client and server-side validation
- **Error Handling**: Graceful error management
- **Data Persistence**: MongoDB with proper indexing
- **Session Management**: Secure user sessions

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Optimizations
- Collapsible navigation
- Touch-friendly buttons
- Optimized form layouts
- Swipe gestures support

## 🎯 Business Logic

### Event Registration
- Automatic capacity checking
- Duplicate registration prevention
- Real-time attendee count updates
- Registration confirmation system

### User Management
- Role-based access control
- Profile management system
- Secure authentication flow
- Password strength validation

### Analytics & Reporting
- Event performance metrics
- Registration trends
- User engagement statistics
- Exportable attendee lists

## 🔮 Future Enhancements

### Planned Features
- **Payment Integration**: Paid event support
- **Email Notifications**: Automated event reminders
- **Calendar Integration**: Export to calendar apps
- **Social Features**: Event sharing and reviews
- **Advanced Analytics**: Detailed reporting dashboard
- **Mobile App**: Native mobile applications

### Technical Improvements
- **Real-time Updates**: WebSocket integration
- **Image Upload**: Event image management
- **API Documentation**: Swagger/OpenAPI docs
- **Testing Suite**: Comprehensive test coverage
- **Performance**: Caching and optimization

## 🐛 Troubleshooting

### Common Issues
1. **Database Connection**: Ensure MongoDB is running
2. **Port Conflicts**: Check if port 3000 is available
3. **Admin Access**: Use seed script to create admin user
4. **Theme Issues**: Clear browser cache and localStorage

### Development Tips
- Use `npm run dev` for auto-restart during development
- Check browser console for client-side errors
- Monitor server logs for API issues
- Use MongoDB Compass for database inspection

## 📄 License & Credits

### Dependencies
- **Express.js**: Web framework
- **Mongoose**: MongoDB ODM
- **bcrypt**: Password hashing
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment configuration

### Design Credits
- **Google Fonts**: Inter & Playfair Display
- **Icons**: Custom Unicode symbols
- **Color Palette**: Custom design system

---

**EventHub** - Where Memorable Experiences Begin ⚡

