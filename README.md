# Netflix Clone - Full Stack Application

A complete Netflix clone with authentication, built using Node.js, Express, MySQL, and vanilla JavaScript.

## Features

- User Registration & Login with bcrypt password hashing
- Session-based authentication
- Protected dashboard routes
- Netflix-style UI with glassmorphism auth pages
- Movie browsing with TMDB API integration
- Responsive design

## Tech Stack

### Frontend
- HTML5
- CSS3 (Glassmorphism & Netflix dark theme)
- Vanilla JavaScript

### Backend
- Node.js
- Express.js
- express-session for session management
- bcrypt for password hashing

### Database
- MySQL with mysql2

## Prerequisites

Before running this application, make sure you have:

1. Node.js (v14 or higher)
2. MySQL Server (v5.7 or higher)
3. TMDB API Key (free from https://www.themoviedb.org/settings/api)

## Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure MySQL Database

Create a MySQL database:

```sql
CREATE DATABASE netflix_clone;
```

The application will automatically create the required tables on startup.

### 3. Configure Environment Variables

Edit the `.env` file with your credentials:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=netflix_clone

# Session Secret (change this to a random string)
SESSION_SECRET=your_super_secret_key_change_this

# TMDB API Key
TMDB_API_KEY=your_tmdb_api_key_here

# Server Port
PORT=3000
```

### 4. Get TMDB API Key

1. Go to https://www.themoviedb.org/
2. Create a free account
3. Go to Settings > API
4. Request an API key (choose "Developer" option)
5. Copy your API key to the `.env` file

## Running the Application

### Development Mode (with auto-restart)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on http://localhost:3000

## Usage

### 1. Register a New Account

- Navigate to http://localhost:3000/register.html
- Fill in all required fields:
  - User ID (unique)
  - Full Name
  - Email (unique)
  - Phone
  - Password (minimum 6 characters)
- Click "Register"

### 2. Login

- Navigate to http://localhost:3000/login.html
- Enter your email and password
- Optionally check "Remember me" for extended session
- Click "Log in"

### 3. Browse Movies

- After login, you'll be redirected to the dashboard
- Browse movies in different categories:
  - Trending Now
  - Top Rated
  - Popular
- Click on any movie poster to see details
- Use the logout button to end your session

## Project Structure

```
project-root/
├── server.js              # Main server file
├── db.js                  # Database configuration
├── package.json           # Dependencies
├── .env                   # Environment variables
├── README.md             # This file
├── routes/
│   ├── auth.js           # Authentication routes
│   └── dashboard.js      # Dashboard routes
├── middleware/
│   └── authMiddleware.js # Auth protection middleware
└── public/
    ├── login.html        # Login page
    ├── register.html     # Registration page
    ├── dashboard.html    # Dashboard page
    ├── auth.css          # Auth pages styling
    ├── dashboard.css     # Dashboard styling
    ├── dashboard.js      # Dashboard functionality
    └── script.js         # Common utilities
```

## Security Features

- Password hashing with bcrypt (10 salt rounds)
- SQL injection prevention with prepared statements
- Session-based authentication
- HTTP-only cookies
- Protected routes with middleware
- Input validation on both client and server

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user

### Dashboard
- `GET /dashboard` - Dashboard page (protected)
- `GET /dashboard/user` - Get user info (protected)
- `GET /dashboard/movies/:category` - Fetch movies (protected)

## Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database exists

### TMDB API Error
- Verify API key is correct
- Check internet connection
- Ensure API key is active

### Session Issues
- Clear browser cookies
- Check SESSION_SECRET is set
- Restart the server

## Future Enhancements

- Password reset functionality
- Email verification
- User profiles
- Watchlist feature
- Video playback
- Search functionality
- Admin panel

## License

ISC

## Author

Built as a learning project
