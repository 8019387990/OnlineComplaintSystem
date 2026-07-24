# 📝 Online Complaint Registration System

A full-stack web application developed using the MERN stack that allows users to register, log in, submit complaints, and track their complaint status. An administrator can view all complaints and update their status through an admin dashboard.

---

## 📌 Features

### User
- User Registration
- User Login
- Submit Complaints
- View Complaint History
- Track Complaint Status
- User Dashboard
- Logout

### Admin
- View All Complaints
- Update Complaint Status
- Manage Complaints through Admin Dashboard

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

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

## 🚀 Installation

### Clone the Repository

```bash
git clone https://github.com/8019387990/OnlineComplaintSystem.git
```

### Go to Project Folder

```bash
cd OnlineComplaintSystem
```

### Install Backend Dependencies

```bash
cd server
npm install
```

### Start Backend Server

```bash
npm start
```

### Install Frontend Dependencies (if using Vite)

```bash
cd ../client
npm install
npm run dev
```

---

## 🔐 Environment Variables

Create a `.env` file inside the `server` folder.

```
PORT=5000
MONGO_URI=Your_MongoDB_Connection_String
JWT_SECRET=Your_JWT_Secret
```

---

## 📸 Screenshots

Add screenshots of:

- Home Page
- Register Page
- Login Page
- User Dashboard
- Complaint Form
- Admin Dashboard

---

## 🌟 Future Enhancements

- Email Notifications
- Complaint Search
- Image Upload
- Complaint Analytics Dashboard
- Mobile Responsive Design

---

## 👩‍💻 Author

**Bukya Nandini**

- GitHub: https://github.com/8019387990

---

## 📄 License

This project is developed for educational purposes.
