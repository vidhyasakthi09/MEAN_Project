# Food Recipe MEAN Stack Application

A full-stack web application built with MongoDB, Express.js, Angular 18, and Node.js for browsing and bookmarking food recipes.

## 🚀 Quick Start

### Start Both Servers with One Command

```bash
npm start
```

This will start both the backend (port 3000) and frontend (port 4200) servers simultaneously with color-coded output.

### Alternative Commands

**Frontend only:**
```bash
npm run start:frontend
```

**Backend only:**
```bash
npm run start:backend
```

**Using the shell script:**
```bash
./start.sh
```

## 📋 Access the Application

- **Frontend:** http://localhost:4200
- **Backend API:** http://localhost:3000

## �� Sample Login Credentials

- **Email:** test@example.com
- **Username:** testuser
- **Password:** testpass123

## 🛠️ Available Scripts

- `npm start` - Start both frontend and backend servers
- `npm run start:frontend` - Start only the Angular frontend
- `npm run start:backend` - Start only the Express backend
- `npm run start:dev` - Start using shell script
- `npm run build` - Build the Angular app for production
- `npm test` - Run tests

## �� Tech Stack

- **Frontend:** Angular 18, Material Design Lite, Bootstrap
- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Authentication:** bcrypt, express-session
- **API:** TheMealDB API for recipe data

## ⚙️ Setup

1. **Install dependencies:**
   ```bash
   npm install
   cd api && npm install && cd ..
   ```

2. **Start MongoDB** (ensure MongoDB is running)

3. **Run the application:**
   ```bash
   npm start
   ```

## 🎯 Features

- User registration and authentication
- Browse recipes by category
- Search for recipes
- View detailed recipe instructions
- Bookmark favorite recipes
- User profile management

## 📝 Important: Enable Bookmark Feature

After logging in, open browser console (F12) and run:
```javascript
sessionStorage.setItem('user_id', 'logged_in');
sessionStorage.setItem('username', 'your_username');
location.reload();
```

---

Built with ❤️ using the MEAN Stack
