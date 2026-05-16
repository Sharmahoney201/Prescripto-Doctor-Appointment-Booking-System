# 🏥 Prescripto — Doctor Appointment Booking System

> **MCA 4th Semester Final Project**
> Centre for Development of Advanced Computing (CDAC), Noida

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Backend](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-green)]()
[![Frontend](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-blue)]()
[![Database](https://img.shields.io/badge/Database-MongoDB%20Atlas-brightgreen)]()
[![Styling](https://img.shields.io/badge/Styling-Tailwind%20CSS-38bdf8)]()
[![Deployment](https://img.shields.io/badge/Deployed-Render%20%2B%20Vercel-black)]()

---

## 👨‍👩‍👧‍👦 Team

| Name | Role |
|------|------|
| **Honey Sharma** | Full Stack Developer — Backend, API, Deployment |
| Team Member 2 | Role |
| Team Member 3 | Role |
| Team Member 4 | Role |
| Team Member 5 | Role |

> **Institution:** CDAC Noida | **Programme:** Master of Computer Applications (MCA) | **Semester:** 4th

---

## 📌 Project Overview

**Prescripto** is a full-stack Doctor Appointment Booking System developed as our MCA 4th semester capstone project. Built on the **MERN Stack** (MongoDB, Express.js, React.js, Node.js), the platform digitises the medical appointment process by connecting patients with doctors through an intuitive, secure, and role-based web application.

The system supports three distinct user roles — **Patient**, **Doctor**, and **Admin** — each with their own authenticated dashboard and feature set. The backend exposes a RESTful API secured with JWT, handles image uploads via Cloudinary, and manages appointment scheduling with MongoDB Atlas. The frontend delivers a fast, responsive experience built with React (Vite) and Tailwind CSS.

---

## 🚀 Key Features

### 👤 Patient
- Register and log in securely with JWT authentication
- Browse doctors by speciality (General Physician, Gynecologist, Dermatologist, Pediatrician, Neurologist, Gastroenterologist)
- Book, view, and cancel appointments
- Update profile with photo upload
- Online payment support

### 🩺 Doctor
- Secure login with role-based dashboard
- View, complete, and cancel appointments
- Update professional profile and availability status
- Personal dashboard with earnings, patient count, and appointment metrics

### 🛠️ Admin
- Add new doctors with image upload to Cloudinary
- View and manage all registered doctors
- Toggle doctor availability
- View all appointments across the platform
- System-wide analytics dashboard

### 🔐 Security
- JWT authentication for all three roles
- bcrypt password hashing
- Role-based middleware protecting every route
- CORS configured per environment

---

## 📁 Project Structure

```
Prescripto/
├── backend/                        # Node.js + Express API
│   ├── assets/                     # Doctor seed images (doc1.png … doc15.png)
│   ├── config/
│   │   ├── Autoseed.js             # Auto-seeds doctors on first server start
│   │   ├── cloudinary.js           # Cloudinary configuration
│   │   └── mongodb.js              # MongoDB connection
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── doctorController.js
│   │   └── userController.js
│   ├── middlewares/
│   │   ├── authAdmin.js
│   │   ├── authDoctor.js
│   │   ├── authUser.js
│   │   └── multer.js               # Memory storage for Cloudinary streaming
│   ├── models/
│   │   ├── appointmentModel.js
│   │   ├── doctorModel.js
│   │   └── userModel.js
│   ├── routes/
│   │   ├── adminRoute.js
│   │   ├── doctorRoute.js
│   │   └── userRoute.js
│   ├── server.js
│   └── package.json
│
├── frontend/                       # Patient-facing React app (Vite)
│   ├── src/
│   │   ├── assets/
│   │   ├── components/             # Banner, Hero, Navbar, DoctorCard, etc.
│   │   ├── context/                # AppContext (global state)
│   │   └── pages/                  # Home, Doctors, Appointment, Profile, etc.
│   ├── vercel.json
│   └── package.json
│
└── admin-portal/                   # Admin + Doctor React app (Vite)
    ├── src/
    │   ├── components/             # Navbar, Sidebar, DoctorCard
    │   ├── context/                # AdminContext, DoctorContext, AppContext
    │   └── pages/
    │       ├── admin/              # Dashboard, AddDoctor, DoctorsList, Appointments
    │       ├── doctor/             # DoctorDashboard, DoctorAppointments, DoctorProfile
    │       └── auth/               # Login, NotFound, NotAuthorized
    ├── vercel.json
    └── package.json
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Tailwind CSS, Axios, React Router v7, React Toastify |
| Backend | Node.js, Express.js 5 |
| Database | MongoDB Atlas, Mongoose |
| Auth | JSON Web Tokens (JWT), bcrypt |
| File Upload | Multer (memory storage), Cloudinary |
| Deployment | Render (backend), Vercel (frontend + admin) |

---

## 🔧 Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Cloudinary account

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd Prescripto
```

### 2. Backend
```bash
cd backend
npm install
```

Create `backend/.env`:
```env
PORT=8000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net
JWT_SECRET=<your_long_random_secret>
CLOUDINARY_NAME=<your_cloud_name>
CLOUDINARY_API_KEY=<your_api_key>
CLOUDINARY_API_SECRET=<your_api_secret>
ADMIN_EMAIL=admin@prescripto.com
ADMIN_PASSWORD=Admin@12345
```

Start the backend:
```bash
npm run server
```

> On first start, the server automatically seeds 15 doctors with real images into MongoDB via Cloudinary. Subsequent restarts skip seeding.

### 3. Frontend (Patient App)
```bash
cd frontend
npm install
```

Create `frontend/.env`:
```env
VITE_BACKEND_URL=http://localhost:8000
```

```bash
npm run dev
# Runs on http://localhost:5173
```

### 4. Admin Portal
```bash
cd admin-portal
npm install
```

Create `admin-portal/.env`:
```env
VITE_BACKEND_URL=http://localhost:8000
```

```bash
npm run dev
# Runs on http://localhost:5174
```

---

## 🌐 API Endpoints

### User `/api/user`
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register new patient |
| POST | `/login` | Patient login |
| GET | `/get-profile` | Get profile (auth) |
| POST | `/update-profile` | Update profile + photo (auth) |
| POST | `/book-appointment` | Book appointment (auth) |
| GET | `/appointments` | List appointments (auth) |
| POST | `/cancel-appointment` | Cancel appointment (auth) |
| POST | `/make-payment` | Make payment (auth) |

### Doctor `/api/doctor`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/list` | Public doctor list |
| POST | `/login` | Doctor login |
| GET | `/appointments` | Own appointments (auth) |
| POST | `/complete-appointment` | Mark complete (auth) |
| POST | `/cancel-appointment` | Cancel (auth) |
| GET | `/dashboard` | Dashboard metrics (auth) |
| GET | `/profile` | Get profile (auth) |
| POST | `/update-profile` | Update profile (auth) |

### Admin `/api/admin`
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/login` | Admin login |
| POST | `/add-doctor` | Add doctor with image (auth) |
| GET | `/all-doctors` | All doctors (auth) |
| POST | `/change-availability` | Toggle availability (auth) |
| GET | `/appointments` | All appointments (auth) |
| POST | `/cancel-appointment` | Cancel any appointment (auth) |
| GET | `/dashboard` | System dashboard (auth) |

---

## 📦 Deployment

### Backend → Render
- **Root Directory:** leave blank (deploy whole repo)
- **Build Command:** `cd backend && npm install`
- **Start Command:** `cd backend && node server.js`
- Add all `.env` variables in Render's Environment dashboard
- Add `ALLOWED_ORIGINS` with your Vercel URLs (comma-separated)

### Frontend → Vercel
- **Root Directory:** `frontend`
- **Environment Variable:** `VITE_BACKEND_URL=https://your-backend.onrender.com`

### Admin Portal → Vercel
- **Root Directory:** `admin-portal`
- **Environment Variable:** `VITE_BACKEND_URL=https://your-backend.onrender.com`

> **Note:** Render's free tier sleeps after 15 minutes of inactivity. The first request after sleep takes ~30 seconds to respond.

---

## 🔮 Future Improvements

- Email/SMS notifications for booking confirmations and reminders
- Real payment gateway integration (Razorpay / Stripe)
- Doctor availability calendar with time-slot management
- Prescription and medical records management
- Advanced admin analytics with charts
- Pagination and search/filter for large datasets
- Mobile app (React Native)

---

## 🎓 Academic Details

| Field | Detail |
|-------|--------|
| Institution | Centre for Development of Advanced Computing (CDAC), Noida |
| Programme | Master of Computer Applications (MCA) |
| Semester | 4th Semester |
| Project Type | Final Year Capstone Project |
| Academic Year | 2025–2026 |

---

## 🙏 Acknowledgments

- **MongoDB Atlas** for cloud database hosting
- **Cloudinary** for seamless image storage and CDN delivery
- **Render & Vercel** for free-tier deployment infrastructure
- The open-source MERN community for documentation and resources
- Our faculty at CDAC Noida for guidance and support throughout the project

---

> Made with ❤️ by Team Prescripto — CDAC Noida MCA Batch 2025–26