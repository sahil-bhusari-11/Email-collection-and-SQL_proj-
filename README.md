# Join Us - Email Signup Application

A full-stack web application that allows users to sign up with their email and displays a live count of total registrants. Built with Express.js, MySQL, and EJS templating.

## 📋 Table of Contents
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Database Setup](#database-setup)
- [API Endpoints](#api-endpoints)
- [File Descriptions](#file-descriptions)

## ✨ Features

- 🎨 Clean, responsive web interface for user signups
- 📊 Real-time count of total registrations displayed on homepage
- 🚫 Duplicate email prevention with user-friendly error messages
- 📧 Email registration with timestamp tracking
- 🤖 Automated test data generation using Faker.js (500+ sample records)
- 🔧 Lightweight Express.js server
- 💾 MySQL database integration

## 📁 Project Structure

```
SQL/
├── app.js                          # Data generation script
├── package.json
├── README.md
└── joinus/                         # Main web application
    ├── app.js                      # Express server & routes
    ├── package.json
    ├── FinishedCSS.css
    ├── public/
    │   ├── css/
    │   │   └── style.css
    │   └── images/
    └── views/
        ├── home.ejs                # Registration form & user count
        └── thanks.ejs              # Thank you confirmation page
```

## 🔧 Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MySQL Server** - [Download](https://www.mysql.com/downloads/)
- **npm** or **yarn** package manager

## 📦 Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd SQL
```

### 2. Install dependencies for the main data generation script
```bash
npm install
```

### 3. Install dependencies for the web application
```bash
cd joinus
npm install
cd ..
```

## ⚙️ Configuration

### Database Connection Setup

Before running the application, update the MySQL connection credentials in both files:

**File: `app.js` (lines 8-10)**
```javascript
const connection = mysql.createConnection({
  host: 'localhost',        // Your MySQL host
  user: 'root',             // Your MySQL username
  password: 'your_password',// Your MySQL password
  database: 'join_us'       // Your database name
});
```

**File: `joinus/app.js` (lines 11-16)**
```javascript
var connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'your_password',
    database: 'join_us'
});
```

## 💾 Database Setup

### 1. Create the database
```sql
CREATE DATABASE join_us;
USE join_us;
```

### 2. Create the users table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. (Optional) Populate with test data
Run the data generation script to insert 500 random test users:
```bash
node app.js
```

## 🚀 Usage

### Start the web application
```bash
cd joinus
npm start
```

The application will be available at: **http://localhost:8080**

### Application Flow
1. Visit the homepage to see the current count of registered users
2. Enter an email address in the registration form
3. Click "Submit" to register
4. If successful, you'll be redirected to a thank you page
5. If the email is already registered, you'll see an error message

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Display homepage with user count and signup form |
| POST | `/register` | Submit user email for registration |
| GET | `/joke` | Return a sample joke (demo endpoint) |
| GET | `/random_num` | Return a random lucky number 0-9 (demo endpoint) |

### Example: Register a User
```bash
curl -X POST http://localhost:8080/register \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "email=user@example.com"
```

## 📄 File Descriptions

### Root Level
- **app.js** - Data generation utility using Faker.js to create sample user data and insert into MySQL
- **package.json** - Dependencies: `mysql2`, `@faker-js/faker`

### joinus/ (Web Application)
- **app.js** - Express server with routes for homepage, registration, and demo endpoints
- **package.json** - Dependencies: `express`, `mysql`, `body-parser`, `faker`
- **FinishedCSS.css** - CSS styling file
- **public/css/style.css** - Main stylesheet for the web application
- **views/home.ejs** - Registration form template + live user count display
- **views/thanks.ejs** - Confirmation page after successful registration

## 🛡️ Error Handling

The application handles several error scenarios:
- **Duplicate Email**: Prevents duplicate registrations and displays user-friendly error message
- **Database Connection**: Logs connection errors to console
- **Query Errors**: Validates and reports database operation failures

## 📝 Notes

- Emails are stored with a timestamp of when they were registered
- The database enforces unique email constraint
- The email count is queried in real-time on each homepage visit
- Demo endpoints (`/joke`, `/random_num`) are included for testing purposes

## 🔐 Security Recommendations

⚠️ **Important**: The current implementation stores database credentials in source files. For production use:
- Use environment variables (`.env` file with `dotenv` package)
- Never commit credentials to version control
- Use prepared statements (already implemented via parameterized queries)
- Add input validation and sanitization

## 📝 License

ISC

## 👤 Author

Sahil

---

**Happy Coding!** 🚀 If you have any questions or suggestions, feel free to open an issue or submit a pull request.
