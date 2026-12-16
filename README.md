# 🏥 Patient Admission Management System

A full-stack web application for managing hospital patient admissions, built with **React.js** and **Django REST Framework**.

**Developed by:** Keshav H R  
**Project:** DScribe - Full Stack Developer Internship Round 1 Task  
**GitHub:** [@keshavkeshavhr-svg](https://github.com/keshavkeshavhr-svg)

---

## 🚀 Live Demo

- **Frontend Application:** https://patient-admission-management-sandy.vercel.app/
- **Backend API:** https://patient-admission-management-1-du7v.onrender.com/api/patients/
- **GitHub Repository:** https://github.com/keshavkeshavhr-svg/patient-admission-management

---

## 📋 Table of Contents

1. [Features](#-features)
2. [Tech Stack](#-tech-stack)
3. [Project Architecture](#-project-architecture)
4. [Installation Guide](#-installation-guide)
5. [API Documentation](#-api-documentation)
6. [Screenshots](#-screenshots)
7. [Validation Rules](#-validation-rules)
8. [Deployment](#-deployment)

---

## ✨ Features

### Core Functionality
✅ **Add Patient** - Register new patients with complete medical information  
✅ **View Patients** - Display all patients in an organized card grid layout  
✅ **Edit Patient** - Update existing patient records  
✅ **Delete Patient** - Remove patient records with confirmation dialog  
✅ **Discharge Patient** - Mark patients as discharged from hospital  
✅ **Search** - Real-time search functionality by patient name  
✅ **Filter** - Multi-criteria filtering by Ward, Department, Doctor, and Status  
✅ **Responsive Design** - Fully responsive UI for desktop, tablet, and mobile devices  

### Technical Features
- **Dual Validation** - Both frontend (React) and backend (Django) validation
- **RESTful API** - Clean and well-documented API endpoints
- **CORS Configured** - Secure cross-origin communication
- **Persistent Storage** - MySQL/PostgreSQL database integration
- **Error Handling** - Comprehensive error messages and user feedback
- **Loading States** - User-friendly loading indicators

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React.js | 18.x | UI Component Library |
| Axios | 1.x | HTTP Client for API calls |
| CSS3 | - | Styling & Responsive Design |
| JavaScript ES6+ | - | Modern JavaScript Features |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Python | 3.13 | Programming Language |
| Django | 5.1.4 | Web Framework |
| Django REST Framework | 3.15.2 | RESTful API Creation |
| django-cors-headers | 4.6.0 | CORS Management |
| django-filter | 24.3 | Advanced Filtering |

### Database
| Technology | Version | Purpose |
|------------|---------|---------|
| MySQL | 8.4.8 | Local Development Database |
| PostgreSQL | - | Production Database (Render) |

### DevOps & Deployment
| Technology | Purpose |
|------------|---------|
| Git & GitHub | Version Control |
| Vercel | Frontend Hosting |
| Render | Backend & Database Hosting |
| Gunicorn | WSGI HTTP Server |

---

## 🏗️ Project Architecture

```
Patient_admission/
│
├── backend/                          # Django Backend
│   ├── patient_management/           # Main Django Project
│   │   ├── __init__.py
│   │   ├── settings.py              # Django Configuration
│   │   ├── urls.py                  # Main URL Routing
│   │   ├── wsgi.py                  # WSGI Configuration
│   │   └── asgi.py
│   │
│   ├── patients/                     # Patients App
│   │   ├── migrations/              # Database Migrations
│   │   ├── __init__.py
│   │   ├── models.py                # Patient Data Model
│   │   ├── serializers.py           # DRF Serializers
│   │   ├── views.py                 # API ViewSets
│   │   ├── urls.py                  # App URL Routing
│   │   ├── admin.py                 # Django Admin Config
│   │   ├── apps.py
│   │   └── tests.py
│   │
│   ├── manage.py                     # Django CLI Tool
│   ├── requirements.txt              # Python Dependencies
│   ├── build.sh                      # Render Build Script
│   └── render.yaml                   # Render Configuration
│
├── frontend/                         # React Frontend
│   ├── public/
│   │   ├── index.html               # HTML Template
│   │   ├── favicon.ico
│   │   └── manifest.json
│   │
│   ├── src/
│   │   ├── components/              # React Components
│   │   │   ├── PatientList.js       # Patient Cards Grid
│   │   │   ├── PatientList.css
│   │   │   ├── PatientForm.js       # Add/Edit Form
│   │   │   ├── PatientForm.css
│   │   │   ├── SearchBar.js         # Search Component
│   │   │   ├── SearchBar.css
│   │   │   ├── FilterBar.js         # Filter Component
│   │   │   ├── FilterBar.css
│   │   │   ├── Modal.js             # Modal Dialog
│   │   │   └── Modal.css
│   │   │
│   │   ├── services/
│   │   │   └── api.js               # Axios API Service
│   │   │
│   │   ├── App.js                   # Main App Component
│   │   ├── App.css                  # Main Styles
│   │   └── index.js                 # React Entry Point
│   │
│   ├── package.json                  # Node Dependencies
│   ├── package-lock.json
│   └── .gitignore
│
├── screenshots/                      # Application Screenshots
│   ├── dashboard.png
│   ├── add-patient.png
│   ├── edit-patient.png
│   ├── search.png
│   ├── filter.png
│   └── mobile-view.png
│
├── .gitignore                        # Git Ignore Rules
└── README.md                         # Project Documentation
```

---

## 📦 Installation Guide

### Prerequisites

Before you begin, ensure you have the following installed:

- **Python** 3.8 or higher → [Download Python](https://www.python.org/downloads/)
- **Node.js** 14 or higher → [Download Node.js](https://nodejs.org/)
- **MySQL** 5.7 or higher → [Download MySQL](https://dev.mysql.com/downloads/)
- **Git** → [Download Git](https://git-scm.com/downloads/)

---

### Step 1: Clone the Repository

```bash
git clone https://github.com/keshavkeshavhr-svg/patient-admission-management.git
cd patient-admission-management
```

---

### Step 2: Backend Setup (Django)

#### 2.1 Navigate to Backend Directory

```bash
cd backend
```

#### 2.2 Create Virtual Environment

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Mac/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

You should see `(venv)` in your terminal prompt.

#### 2.3 Install Python Dependencies

```bash
pip install -r requirements.txt
```

**Packages installed:**
- Django 5.1.4
- djangorestframework 3.15.2
- django-cors-headers 4.6.0
- django-filter 24.3
- mysqlclient 2.3.2

#### 2.4 Setup MySQL Database

**Option A: Using MySQL Command Line**

Open MySQL command line and execute:

```sql
CREATE DATABASE patient_management_db;
CREATE USER 'patient_admin'@'localhost' IDENTIFIED BY 'your_secure_password';
GRANT ALL PRIVILEGES ON patient_management_db.* TO 'patient_admin'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

**Option B: Using MySQL Workbench**

1. Open MySQL Workbench
2. Create a new schema named `patient_management_db`
3. Create a new user `patient_admin` with password
4. Grant all privileges to the user

#### 2.5 Configure Database Connection

Open `backend/patient_management/settings.py` and update the `DATABASES` configuration:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'patient_management_db',
        'USER': 'patient_admin',
        'PASSWORD': 'your_secure_password',  # Replace with your actual password
        'HOST': 'localhost',
        'PORT': '3306',
    }
}
```

#### 2.6 Run Database Migrations

```bash
python manage.py migrate
```

**Expected Output:**
```
Operations to perform:
  Apply all migrations: admin, auth, contenttypes, patients, sessions
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  ...
  Applying patients.0001_initial... OK
```

#### 2.7 Create Superuser (Optional - for Django Admin)

```bash
python manage.py createsuperuser
```

Follow the prompts to create an admin account:
- Username: (your choice)
- Email: (your email)
- Password: (secure password)

#### 2.8 Start Django Development Server

```bash
python manage.py runserver
```

**Expected Output:**
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK.
```

✅ **Backend is now running at:** `http://127.0.0.1:8000/`

**Test the API:** Open browser and visit `http://127.0.0.1:8000/api/patients/`

---

### Step 3: Frontend Setup (React)

**⚠️ IMPORTANT:** Keep the backend server running! Open a **NEW TERMINAL** window.

#### 3.1 Navigate to Frontend Directory

```bash
cd frontend
```

*(If you're in the backend folder, use: `cd ../frontend`)*

#### 3.2 Install Node Dependencies

```bash
npm install
```

**Packages installed:**
- React 18.x
- Axios 1.x
- React Scripts
- Testing Libraries

This may take 2-3 minutes.

#### 3.3 Configure API Endpoint

Open `frontend/src/services/api.js` and ensure the baseURL is set to:

```javascript
const API_URL = 'http://127.0.0.1:8000/api/patients/';
```

For production, it should be:
```javascript
const API_URL = 'https://patient-admission-management-1-du7v.onrender.com/api/patients/';
```

#### 3.4 Start React Development Server

```bash
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

✅ **Frontend is now running at:** `http://localhost:3000/`

The browser should automatically open the application.

---

### Step 4: Verify Installation

#### 4.1 Test Backend API

Visit: `http://127.0.0.1:8000/api/patients/`

You should see the **Django REST Framework Browsable API** interface with an empty patient list.

#### 4.2 Test Frontend Application

Visit: `http://localhost:3000/`

You should see the **Patient Admission Management Dashboard** with:
- Search bar at the top
- Filter options (Ward, Department, Doctor, Status)
- "Add Patient" button
- Empty state or patient cards grid

#### 4.3 Test Full Stack Integration

1. Click **"Add Patient"** button
2. Fill in the form:
   - Name: John Doe
   - Age: 45
   - Gender: Male
   - Ward: ICU
   - Department: Cardiology
   - Doctor: Dr. Sharma
   - Admission Date: (today's date)
3. Click **"Add Patient"**
4. ✅ Patient card should appear on the dashboard

**🎉 Congratulations! Your application is now running successfully!**

---

## 🔌 API Documentation

### Base URL

**Local Development:** `http://127.0.0.1:8000/api/patients/`  
**Production:** `https://patient-admission-management-1-du7v.onrender.com/api/patients/`

---

### Endpoints

#### 1. Get All Patients

```http
GET /api/patients/
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "age": 45,
    "gender": "Male",
    "ward": "ICU",
    "department": "Cardiology",
    "doctor": "Dr. Sharma",
    "admission_date": "2024-01-15",
    "status": "Admitted"
  }
]
```

---

#### 2. Create New Patient

```http
POST /api/patients/
```

**Request Body:**
```json
{
  "name": "Jane Smith",
  "age": 32,
  "gender": "Female",
  "ward": "General Ward",
  "department": "Neurology",
  "doctor": "Dr. Patel",
  "admission_date": "2024-01-16",
  "status": "Admitted"
}
```

**Response:** `201 Created`

---

#### 3. Get Single Patient

```http
GET /api/patients/{id}/
```

**Example:** `GET /api/patients/1/`

---

#### 4. Update Patient (Full Update)

```http
PUT /api/patients/{id}/
```

**Request Body:** All fields required

---

#### 5. Update Patient (Partial Update)

```http
PATCH /api/patients/{id}/
```

**Request Body:** Only fields to update

**Example:**
```json
{
  "ward": "Private Ward",
  "status": "Discharged"
}
```

---

#### 6. Delete Patient

```http
DELETE /api/patients/{id}/
```

**Response:** `204 No Content`

---

#### 7. Discharge Patient

```http
POST /api/patients/{id}/discharge/
```

**Response:**
```json
{
  "message": "Patient discharged successfully",
  "patient": {
    "id": 1,
    "name": "John Doe",
    "status": "Discharged"
  }
}
```

---

### Query Parameters

#### Search

```http
GET /api/patients/?search=john
```

Searches in patient names (case-insensitive).

---

#### Filter by Ward

```http
GET /api/patients/?ward=ICU
```

**Available Options:**
- General Ward
- ICU
- Private Ward
- Emergency Ward
- Pediatric Ward

---

#### Filter by Department

```http
GET /api/patients/?department=Cardiology
```

**Available Options:**
- Cardiology
- Neurology
- Orthopedics
- Pediatrics
- General Medicine
- Surgery
- Emergency

---

#### Filter by Doctor

```http
GET /api/patients/?doctor=Dr.%20Sharma
```

**Available Options:**
- Dr. Sharma
- Dr. Patel
- Dr. Kumar
- Dr. Singh
- Dr. Reddy
- Dr. Gupta
- Dr. Mehta

---

#### Filter by Status

```http
GET /api/patients/?status=Admitted
```

**Available Options:**
- Admitted
- Discharged

---

#### Combine Multiple Filters

```http
GET /api/patients/?ward=ICU&department=Cardiology&status=Admitted
```

---

## 📸 Screenshots

### 1. Dashboard View
![Dashboard](screenshots/dashboard.png)
*Main dashboard showing patient cards with search and filter options*

---

### 2. Add Patient Form
![Add Patient](screenshots/add-patient.png)
*Modal form for adding new patients with validation*

---

### 3. Edit Patient Form
![Edit Patient](screenshots/edit-patient.png)
*Edit existing patient information*

---

### 4. Search Functionality
![Search](screenshots/search.png)
*Real-time search by patient name*

---

### 5. Filter Functionality
![Filter](screenshots/filter.png)
*Multi-criteria filtering options*

---

### 6. Mobile Responsive View
![Mobile View](screenshots/mobile-view.png)
*Fully responsive design for mobile devices*

---

## ✅ Validation Rules

### Name Field
- **Required:** Yes
- **Type:** String
- **Pattern:** Letters, spaces, and periods only
- **Examples:** 
  - ✅ "John Doe"
  - ✅ "Dr. Sarah Smith"
  - ❌ "John123"
  - ❌ "John@Doe"

---

### Age Field
- **Required:** Yes
- **Type:** Integer
- **Range:** 0 to 120
- **Examples:**
  - ✅ 25
  - ✅ 65
  - ❌ -5
  - ❌ 150

---

### Gender Field
- **Required:** Yes
- **Type:** Dropdown
- **Options:**
  - Male
  - Female
  - Other

---

### Ward Field
- **Required:** Yes
- **Type:** Dropdown
- **Options:**
  - General Ward
  - ICU
  - Private Ward
  - Emergency Ward
  - Pediatric Ward

---

### Department Field
- **Required:** Yes
- **Type:** Dropdown
- **Options:**
  - Cardiology
  - Neurology
  - Orthopedics
  - Pediatrics
  - General Medicine
  - Surgery
  - Emergency

---

### Doctor Field
- **Required:** Yes
- **Type:** Dropdown
- **Options:**
  - Dr. Sharma
  - Dr. Patel
  - Dr. Kumar
  - Dr. Singh
  - Dr. Reddy
  - Dr. Gupta
  - Dr. Mehta

---

### Admission Date Field
- **Required:** Yes
- **Type:** Date
- **Validation:**
  - Must be today's date or a past date
  - Cannot be a future date
- **Examples:**
  - ✅ 2024-01-15 (past date)
  - ✅ 2024-01-16 (today)
  - ❌ 2024-01-20 (future date)

---

### Status Field
- **Required:** No (Auto-set)
- **Type:** Dropdown
- **Options:**
  - Admitted (default for new patients)
  - Discharged
- **Note:** Automatically set to "Admitted" when creating new patient

---

## 🚀 Deployment

### Frontend Deployment (Vercel)

#### Prerequisites
- Vercel account ([Sign up here](https://vercel.com/signup))
- GitHub repository connected

#### Steps

1. **Login to Vercel**
   ```bash
   npm install -g vercel
   vercel login
   ```

2. **Deploy Frontend**
   ```bash
   cd frontend
   vercel
   ```

3. **Configuration**
   - **Framework Preset:** Create React App
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`
   - **Install Command:** `npm install`

4. **Environment Variables** (Optional)
   - `REACT_APP_API_URL` = Your backend URL

5. **Production URL**
   - https://patient-admission-management-sandy.vercel.app/

---

### Backend Deployment (Render)

#### Prerequisites
- Render account ([Sign up here](https://render.com/))
- GitHub repository connected

#### Steps

1. **Create PostgreSQL Database**
   - Go to Render Dashboard → New → PostgreSQL
   - Name: `patient-management-db`
   - Plan: Free
   - Copy the **Internal Database URL**

2. **Create Web Service**
   - Go to Render Dashboard → New → Web Service
   - Connect your GitHub repository
   - Name: `patient-admission-management`
   - Region: Choose closest to you
   - Branch: `main`
   - Root Directory: `backend`
   - Runtime: Python 3
   - Build Command: `./build.sh`
   - Start Command: `gunicorn patient_management.wsgi:application`

3. **Environment Variables**
   
   Add the following in Render dashboard:

   | Key | Value |
   |-----|-------|
   | `DATABASE_URL` | (Paste your PostgreSQL Internal URL) |
   | `SECRET_KEY` | (Generate random secret key) |
   | `DEBUG` | `False` |
   | `ALLOWED_HOSTS` | `patient-admission-management-1-du7v.onrender.com` |
   | `CORS_ALLOWED_ORIGINS` | `https://patient-admission-management-sandy.vercel.app` |

4. **Build Files**

   **backend/build.sh:**
   ```bash
   #!/usr/bin/env bash
   set -o errexit

   pip install -r requirements.txt
   python manage.py collectstatic --no-input
   python manage.py migrate
   ```

   **backend/requirements.txt (add these for production):**
   ```
   gunicorn==21.2.0
   dj-database-url==2.1.0
   psycopg2-binary==2.9.9
   whitenoise==6.6.0
   ```

5. **Production URL**
   - https://patient-admission-management-1-du7v.onrender.com/

---

## 👨‍💻 Developer

**Keshav H R**

- **GitHub:** [@keshavkeshavhr-svg](https://github.com/keshavkeshavhr-svg)
- **Email:** keshavkeshavhr@gmail.com
- **LinkedIn:** [Add your LinkedIn profile]

---

## 📄 License

This project is developed as part of the **DScribe Full Stack Developer Internship** selection process.

---

## 🙏 Acknowledgments

- **DScribe | Unriddle Technologies Pvt Ltd** - For the internship opportunity
- **Django Documentation** - https://docs.djangoproject.com/
- **React Documentation** - https://react.dev/
- **Django REST Framework** - https://www.django-rest-framework.org/

---

## 📝 Project Notes

### Features NOT Included (As Per Requirements)
- ❌ Login/Signup functionality
- ❌ Authentication & Authorization
- ❌ User roles and permissions

### Technical Highlights
- ✅ Fully functional CRUD operations
- ✅ RESTful API architecture
- ✅ Responsive design for all devices
- ✅ Real-time search and filtering
- ✅ Frontend and backend validation
- ✅ Error handling and user feedback
- ✅ Clean and maintainable code
- ✅ Production-ready deployment
- ✅ Comprehensive documentation

---

## 🐛 Troubleshooting

### Common Issues

#### Issue: MySQL Connection Error

**Error:** `django.db.utils.OperationalError: (2003, "Can't connect to MySQL server")`

**Solution:**
1. Ensure MySQL service is running
2. Check username and password in settings.py
3. Verify database exists: `SHOW DATABASES;` in MySQL
4. Check MySQL port (default 3306)

---

#### Issue: CORS Error in Browser

**Error:** `Access to XMLHttpRequest has been blocked by CORS policy`

**Solution:**
1. Add frontend URL to `CORS_ALLOWED_ORIGINS` in backend settings.py
2. Ensure `django-cors-headers` is installed
3. Check `MIDDLEWARE` includes `'corsheaders.middleware.CorsMiddleware',`

---

#### Issue: Module Not Found

**Error:** `ModuleNotFoundError: No module named 'rest_framework'`

**Solution:**
```bash
# Activate virtual environment first
pip install -r requirements.txt
```

---

#### Issue: Port Already in Use

**Error:** `Error: That port is already in use.`

**Solution:**

**For Backend (Port 8000):**
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:8000 | xargs kill -9
```

**For Frontend (Port 3000):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

---

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review the [Installation Guide](#-installation-guide)
3. Contact: keshavkeshavhr@gmail.com

---

**Last Updated:** January 16, 2024

---

## ⭐ Thank You

Thank you for reviewing this project. I look forward to discussing this implementation and the opportunity to join **DScribe** as a Full Stack Developer Intern!

---
