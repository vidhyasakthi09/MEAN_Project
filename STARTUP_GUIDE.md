## ✅ SETUP COMPLETE!

### 🚀 How to Start the Application

Simply run this single command from the project root:

```bash
npm start
```

This will automatically start:
- ✅ **Backend Server** on http://localhost:3000
- ✅ **Frontend Server** on http://localhost:4200

Both servers will run with color-coded output:
- 🔵 BACKEND (blue background)
- 🟣 FRONTEND (magenta background)

### 🛑 How to Stop Both Servers

Press `Ctrl+C` in the terminal where `npm start` is running.

### 📝 Alternative Commands

If you need to run servers separately:

```bash
# Frontend only
npm run start:frontend

# Backend only
npm run start:backend

# Using shell script
./start.sh
```

### 🔐 Login & Test Bookmarks

1. Open http://localhost:4200
2. Register a new account or use test credentials:
   - Email: test@example.com
   - Password: testpass123

3. After login, open Browser Console (F12) and run:
   ```javascript
   sessionStorage.setItem('user_id', 'logged_in');
   sessionStorage.setItem('username', 'your_username');
   location.reload();
   ```

4. Now you can:
   - Click the three dots menu (⋮) to browse categories
   - Search for recipes
   - Add bookmarks to your favorites
   - View your profile

### 🎉 You're All Set!

The application is now ready to use with a single command startup!

---

**Note:** Make sure MongoDB is running before starting the application.
