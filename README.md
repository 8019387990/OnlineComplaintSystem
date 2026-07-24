# 📝 Online Complaint Registration System

A full-stack web application developed using the MERN stack that allows users to register, log in, submit complaints, and track their complaint status. An administrator can view all complaints and update their status through an admin dashboard.

---

## 📌 Features

### 👤 User
- User Registration
- User Login
- Submit Complaints
- View Complaint History
- Track Complaint Status
- User Dashboard
- Logout

### 👨‍💼 Admin
- View All Complaints
- Update Complaint Status
- Manage Complaints through Admin Dashboard

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript
- Vite

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Authentication
- JWT (JSON Web Token)

### Tools
- Git
- GitHub
- VS Code
- Postman

---

## 📂 Project Structure

```
OnlineComplaintSystem
│
├── client
│   ├── css
│   ├── js
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── complaint.html
│   └── admin.html
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

# 🚀 Installation & Setup

## 1. Clone Repository

```bash
git clone https://github.com/8019387990/OnlineComplaintSystem.git
```

## 2. Go to Project Folder

```bash
cd OnlineComplaintSystem
```

---

# ⚙️ Backend Setup

Navigate to server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create `.env` file inside the server folder:

```
PORT=5000
MONGO_URI=Your_MongoDB_Connection_String
JWT_SECRET=Your_JWT_Secret
```

Start backend server:

```bash
npm start
```

Backend will run at:

```
http://localhost:5000/
```

---

# 💻 Frontend Setup

Open another terminal.

Navigate to client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start frontend application:

```bash
npm run dev
```

Frontend will run at:

```
http://localhost:5173/
```

Open the above URL in your browser to view the application.

---

# 🌐 Localhost Output

## Client Side (Frontend)

```
http://localhost:5173/
```

Pages available:

- Register Page
- Login Page
- User Dashboard
- Complaint Registration Form
- Admin Dashboard


## Server Side (Backend API)

```
http://localhost:5000/
```

---

# 🔗 API Endpoints

## Authentication

Register User:

```
POST http://localhost:5000/api/auth/register
```

Login User:

```
POST http://localhost:5000/api/auth/login
```

## Complaints

Get Complaints:

```
GET http://localhost:5000/api/complaints
```

Submit Complaint:

```
POST http://localhost:5000/api/complaints
```

---

# 📸 Screenshots

Add screenshots of:

- Home Page
- Register Page
- Login Page
- User Dashboard
- Complaint Form
- Admin Dashboard

---

# 🌟 Future Enhancements

- Email Notifications
- Complaint Search
- Image Upload
- Complaint Analytics Dashboard
- Mobile Responsive Design

---

# 👩‍💻 Author

**Bukya Nandini**

GitHub:

https://github.com/8019387990

---

# 📄 License

This project is developed for educational purposes.
