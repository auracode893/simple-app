# Simple Student App (MERN, ES Modules)

- Register + Login
- Student -> Dashboard (shows own details)
- Admin -> Admin page (view all students, edit any detail)
- Protected routes + NavLinks

## Run (2 terminals)
```
# Terminal 1
cd backend
npm install
node seedAdmin.js     # once -> admin@test.com / admin123
npm start

# Terminal 2
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## Folders
```
backend/   server.js, seedAdmin.js, .env
           models/User.js
           controllers/userController.js
           routes/userRoutes.js
frontend/  src/main.jsx, App.jsx, index.css
           src/components/Navbar.jsx, ProtectedRoute.jsx
           src/pages/Register.jsx, Login.jsx, Dashboard.jsx, Admin.jsx
```

## Flow
Login -> backend checks email + password -> sends user back ->
frontend saves it in localStorage -> ProtectedRoute reads localStorage.
# simple-app
# simple-app
