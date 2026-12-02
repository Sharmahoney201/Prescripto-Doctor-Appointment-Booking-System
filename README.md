# 🏥 Prescripto — Doctor Appointment Booking System

**A Full-Stack MERN Application | MCA 4th Semester Final Year Project | CDAC Noida**

[![Live Patient Portal](https://img.shields.io/badge/Patient%20Portal-Live-success?style=for-the-badge&logo=vercel)](https://prescripto-doctor-appointment-booking-system-i433eop90.vercel.app)
[![Live Admin Portal](https://img.shields.io/badge/Admin%20Portal-Live-blue?style=for-the-badge&logo=vercel)](https://prescripto-admin-one-self.vercel.app)
[![Backend API](https://img.shields.io/badge/Backend%20API-Live-orange?style=for-the-badge&logo=render)](https://prescripto-backend-dfws.onrender.com)

---

## 🌐 Live Application

| Application | Platform | Live URL |
|---|---|---|
| Patient Portal | Vercel | [Open Patient Portal](https://prescripto-doctor-appointment-booking-system-i433eop90.vercel.app) |
| Admin & Doctor Portal | Vercel | [Open Admin Portal](https://prescripto-admin-one-self.vercel.app) |
| Backend REST API | Render | [Open Backend API](https://prescripto-backend-dfws.onrender.com) |
| Database | MongoDB Atlas | Cloud Hosted |

> **Note:** The backend is hosted on Render's free tier. It may take approximately 30 seconds to respond to the first request after a period of inactivity.

---

## 📌 Project Overview

**Prescripto** is a full-stack Doctor Appointment Booking System developed as an MCA 4th Semester Capstone Project at the Centre for Development of Advanced Computing (CDAC), Noida.

Built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js), Prescripto digitises the traditional doctor appointment process by providing a centralized platform that connects patients with doctors through an intuitive, secure, and responsive web application.

The system provides three dedicated user roles — **Patient, Doctor, and Admin** — each with an independent authentication flow and role-based dashboard.

The backend exposes RESTful APIs secured with JWT authentication, manages appointment scheduling through MongoDB Atlas, and handles image uploads using Cloudinary. The frontend applications are built with React 19 and Vite, delivering a modern and responsive user experience.

### 🎯 Project Objectives

- Digitise the doctor appointment booking process.
- Provide patients with easy access to doctors across different specialities.
- Enable doctors to manage appointments and professional profiles.
- Provide administrators with centralized control over doctors and appointments.
- Implement secure authentication and role-based authorization.
- Build a scalable, cloud-hosted healthcare appointment platform.

---

## 🚀 Key Features

### 👤 Patient Portal

- Patient registration and secure login.
- JWT-based authentication.
- Browse and search doctors.
- Filter doctors by speciality:
  - General Physician
  - Gynecologist
  - Dermatologist
  - Pediatrician
  - Neurologist
  - Gastroenterologist
- Book doctor appointments.
- View appointment history.
- Cancel appointments.
- Update personal profile.
- Upload profile photographs.
- Online payment support.

### 🩺 Doctor Portal

- Secure doctor authentication.
- Dedicated doctor dashboard.
- View assigned appointments.
- Complete appointments.
- Cancel appointments.
- Update professional information.
- Manage availability status.
- View earnings and appointment statistics.
- Monitor patient counts.

### 🛠️ Admin Portal

- Secure administrator login.
- Admin dashboard with system-wide analytics.
- Add new doctors.
- Upload doctor profile images through Cloudinary.
- View all registered doctors.
- Manage doctor availability.
- View all appointments across the platform.
- Cancel appointments.
- Monitor overall platform activity.

### 🔐 Security Features

- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access control.
- Separate authentication middleware for Patient, Doctor, and Admin.
- Protected REST API endpoints.
- Environment-based CORS configuration.
- Secure environment variable management.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite |
| Styling | Tailwind CSS |
| Routing | React Router v7 |
| HTTP Client | Axios |
| Notifications | React Toastify |
| Backend | Node.js, Express.js 5 |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcrypt |
| File Upload | Multer |
| Image Storage | Cloudinary |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

---

## 📁 Project Structure

```text
Prescripto/
│
├── backend/
│   ├── assets/
│   │   └── doc1.png ... doc15.png
│   │
│   ├── config/
│   │   ├── Autoseed.js
│   │   ├── cloudinary.js
│   │   └── mongodb.js
│   │
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── doctorController.js
│   │   └── userController.js
│   │
│   ├── middlewares/
│   │   ├── authAdmin.js
│   │   ├── authDoctor.js
│   │   ├── authUser.js
│   │   └── multer.js
│   │
│   ├── models/
│   │   ├── appointmentModel.js
│   │   ├── doctorModel.js
│   │   └── userModel.js
│   │
│   ├── routes/
│   │   ├── adminRoute.js
│   │   ├── doctorRoute.js
│   │   └── userRoute.js
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│   │
│   ├── vercel.json
│   └── package.json
│
├── admin-portal/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│   │       ├── admin/
│   │       ├── doctor/
│   │       └── auth/
│   │
│   ├── vercel.json
│   └── package.json
│
└── README.md
```

---

## 🔧 Local Installation & Setup

### Prerequisites

Make sure you have the following installed:

- Node.js v18 or later
- npm
- MongoDB Atlas account
- Cloudinary account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Sharmahoney201/Prescripto-Doctor-Appointment-Booking-System.git

cd Prescripto-Doctor-Appointment-Booking-System
```

### 2. Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=8000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_long_random_secret

CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password

ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174
```

Start the backend:

```bash
npm run server
```

Backend runs at:

```text
http://localhost:8000
```

The backend automatically seeds doctor records on initial startup if the doctors collection is empty.

### 3. Patient Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
```

Create `frontend/.env`:

```env
VITE_BACKEND_URL=http://localhost:8000
```

Start the frontend:

```bash
npm run dev
```

Patient application:

```text
http://localhost:5173
```

### 4. Admin Portal Setup

Open another terminal:

```bash
cd admin-portal

npm install
```

Create `admin-portal/.env`:

```env
VITE_BACKEND_URL=http://localhost:8000
```

Start the admin portal:

```bash
npm run dev
```

Admin application:

```text
http://localhost:5174
```

---

## 🌐 REST API Endpoints

### Patient APIs

Base URL: `/api/user`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register patient |
| POST | `/login` | Patient login |
| GET | `/get-profile` | Get patient profile |
| POST | `/update-profile` | Update profile and photo |
| POST | `/book-appointment` | Book appointment |
| GET | `/appointments` | Get patient appointments |
| POST | `/cancel-appointment` | Cancel appointment |
| POST | `/make-payment` | Process payment |

### Doctor APIs

Base URL: `/api/doctor`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/list` | Get doctor list |
| POST | `/login` | Doctor login |
| GET | `/appointments` | Get doctor's appointments |
| POST | `/complete-appointment` | Complete appointment |
| POST | `/cancel-appointment` | Cancel appointment |
| GET | `/dashboard` | Get dashboard metrics |
| GET | `/profile` | Get doctor profile |
| POST | `/update-profile` | Update doctor profile |

### Admin APIs

Base URL: `/api/admin`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/login` | Admin login |
| POST | `/add-doctor` | Add new doctor |
| GET | `/all-doctors` | Get all doctors |
| POST | `/change-availability` | Update doctor availability |
| GET | `/appointments` | Get all appointments |
| POST | `/cancel-appointment` | Cancel appointment |
| GET | `/dashboard` | Get system dashboard |

---

## 📦 Production Deployment

Prescripto is deployed using Render, Vercel, and MongoDB Atlas.

### Backend Deployment — Render

| Configuration | Value |
|---|---|
| Platform | Render |
| Build Command | `cd backend && npm install` |
| Start Command | `cd backend && node server.js` |
| Port | `8000` |
| Database | MongoDB Atlas |

Production backend:

https://prescripto-backend-dfws.onrender.com

Required environment variables:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password

ALLOWED_ORIGINS=https://prescripto-doctor-appointment-booking-system-i433eop90.vercel.app,https://prescripto-admin-one-self.vercel.app
```

### Patient Frontend Deployment — Vercel

| Configuration | Value |
|---|---|
| Platform | Vercel |
| Root Directory | `frontend` |
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

Environment variable:

```env
VITE_BACKEND_URL=https://prescripto-backend-dfws.onrender.com
```

Live URL:

https://prescripto-doctor-appointment-booking-system-i433eop90.vercel.app

### Admin Portal Deployment — Vercel

| Configuration | Value |
|---|---|
| Platform | Vercel |
| Root Directory | `admin-portal` |
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

Environment variable:

```env
VITE_BACKEND_URL=https://prescripto-backend-dfws.onrender.com
```

Live URL:

https://prescripto-admin-one-self.vercel.app

---

## 🔮 Future Enhancements

- Email and SMS notifications for booking confirmations.
- Appointment reminders.
- Full Razorpay or Stripe payment gateway integration.
- Advanced doctor availability calendar.
- Time-slot-based appointment scheduling.
- Prescription management.
- Patient medical records.
- Advanced analytics and reporting.
- Pagination and advanced search filters.
- React Native mobile application.

---

## 🎓 Academic Information

| Field | Details |
|---|---|
| Institution | Centre for Development of Advanced Computing (CDAC), Noida |
| Programme | Master of Computer Applications (MCA) |
| Semester | 4th Semester |
| Project Type | Final Year Capstone Project |
| Academic Year | 2025–2026 |
| Project Name | Prescripto — Doctor Appointment Booking System |

---

## 👨‍👩‍👧‍👦 Project Team

| Name | Role |
|---|---|
| Honey Sharma | Full Stack Developer — Backend, API & Deployment |
| Team Member 2 | To be updated |
| Team Member 3 | To be updated |
| Team Member 4 | To be updated |
| Team Member 5 | To be updated |

---

## 🙏 Acknowledgments

We would like to express our gratitude to:

- **CDAC Noida** for providing the academic platform and guidance.
- **MongoDB Atlas** for cloud database hosting.
- **Cloudinary** for image storage and CDN delivery.
- **Render** for backend deployment.
- **Vercel** for frontend hosting.
- The open-source MERN community for its documentation and resources.
- Our faculty members for their valuable guidance and support.

---

## 📜 License

This project is licensed under the **ISC License**.

---

<div align="center">

### Made with ❤️ by Team Prescripto

**CDAC Noida | MCA Batch 2025–26**

[Patient Portal](https://prescripto-doctor-appointment-booking-system-i433eop90.vercel.app) · [Admin Portal](https://prescripto-admin-one-self.vercel.app) · [Backend API](https://prescripto-backend-dfws.onrender.com)

</div>
