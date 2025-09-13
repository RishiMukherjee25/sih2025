# Smart Student Hub Backend

A Node.js/Express backend for the Smart Student Hub application, providing authentication, user management, activities tracking, and analytics.

## Features

- User authentication with JWT tokens
- Role-based access control (Student, Faculty, Admin)
- Activity management system
- Analytics and reporting
- SQLite database for data persistence

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - Get all users (Admin only)

### Activities
- `GET /api/activities` - Get user's activities
- `POST /api/activities` - Create new activity
- `PUT /api/activities/:id/status` - Update activity status (Faculty/Admin)
- `DELETE /api/activities/:id` - Delete activity (Admin only)

### Analytics
- `GET /api/analytics` - Get analytics data (Faculty/Admin only)

## Environment Variables

Create a `.env` file in the backend directory:

```
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

## Database

The application uses SQLite database (`database.db`) which is automatically created on first run.

## Security

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- Role-based access control
- Input validation and sanitization

## Development

To run in development mode with auto-restart:
```bash
npm run dev
```

## Production

For production deployment, set `NODE_ENV=production` and use a proper database like PostgreSQL.
