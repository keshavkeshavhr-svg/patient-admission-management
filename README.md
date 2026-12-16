
# Patient Admission Management System

A full-stack web application for managing hospital patient admissions, built with React.js and Django REST Framework.

**Developed by:** Keshav H R
**Project:** DScribe - Full Stack Developer Intern Round 1 Task

---

## 🚀 Live Demo

- **Frontend:** https://patient-admission-management-sandy.vercel.app/
- **Backend API:** https://patient-admission-management-1-du7v.onrender.com/api/patients/
- **GitHub Repository:** https://github.com/keshavkeshavhr-svg/patient-admission-management

---

## ⚡ Quick Start Guide

**For evaluators who want to run this project locally:**

1. **Clone the repo**: `git clone https://github.com/keshavkeshavhr-svg/patient-admission-management.git`
2. **Setup MySQL**: Create database `patient_management_db` and user `patient_admin`
3. **Backend**: `cd backend` → activate venv → `pip install -r requirements.txt` → `python manage.py migrate` → `python manage.py runserver`
4. **Frontend**: Open new terminal → `cd frontend` → `npm install` → `npm start`
5. **Access**: Frontend at `http://localhost:3000/` | Backend API at `http://127.0.0.1:8000/api/patients/`

👉 **Detailed step-by-step instructions below in [Installation & Setup](#-installation--setup)**

---

## 📋 Table of Contents

- [Quick Start Guide](#-quick-start-guide)
- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [API Endpoints](#-api-endpoints)
- [Screenshots](#-screenshots)
- [Validation Rules](#-validation-rules)
- [Deployment](#-deployment)


---

## Features

### Core Functionality
- ✅ **Add Patient** - Add new patients with complete information
- ✅ **View Patients** - Display all patients in a responsive card grid
- ✅ **Edit Patient** - Update patient information
- ✅ **Delete Patient** - Remove patients with confirmation dialog
- ✅ **Discharge Patient** - Mark patients as discharged
- ✅ **Search** - Real-time search by patient name
- ✅ **Filter** - Filter patients by Ward, Department, Doctor, and Status
- ✅ **Responsive Design** - Works seamlessly on mobile, tablet, and desktop

### Validation
- **Frontend Validation** - Instant feedback on user input
- **Backend Validation** - Server-side data validation
- **Name** - Letters, spaces, and periods only
- **Age** - Must be between 0 and 120
- **Admission Date** - Cannot be a future date
- **Required Fields** - All fields must be filled

---

## Tech Stack


### Frontend
- **React.js** - UI library
- **Axios** - HTTP client for API requests
- **CSS3** - Styling and responsive design
- **JavaScript ES6+** - Modern JavaScript features

### Backend
- **Python 3.13** - Programming language
- **Django 6.1.4** - Web framework
- **Django REST Framework 3.18.3** - RESTful API creation
- **django-cors-headers 4.9.0** - Cross-Origin Resource Sharing
- **django-filter 24.3** - Advanced filtering

### Database
- **MySQL 8.4.8** - Relational database
- **mysqlclient 2.3.2** - MySQL database adapter

### Version Control
- **Git** - Version control system
- **GitHub** - Code repository hosting

---

## Project Structure

```
Patient_admission/
├── backend/                      # Django Backend
│   ├── patient_management/       # Django Project
│   │   ├── settings.py           # Configuration
│   │   └── urls.py               # URL routing
│   │
│   ├── patients/                 # Django App
│   │   ├── models.py             # Patient database model
│   │   ├── serializers.py        # DRF serializers
│   │   ├── views.py              # API endpoints
│   │   ├── urls.py               # App URL routing
│   │   └── admin.py              # Admin configuration
│   │
│   ├── manage.py                 # Django management
│   └── requirements.txt          # Python dependencies
│
├── frontend/                     # React Frontend
│   ├── public/
│   │   └── index.html
│   │
│   ├── src/
│   │   ├── components/           # React components
│   │   │   ├── PatientList.js    # Patient card grid
│   │   │   ├── PatientForm.js    # Add/Edit form
│   │   │   ├── SearchBar.js      # Search component
│   │   │   ├── FilterBar.js      # Filter component
│   │   │   └── Modal.js          # Modal dialog
│   │   │
│   │   ├── services/
│   │   │   └── api.js            # Axios API calls
│   │   │
│   │   ├── App.js                # Main component
│   │   └── App.css               # Styles
│   │
│   └── package.json              # Node dependencies
│
├── screenshots/                  # Application screenshots
├── .gitignore                    # Git ignore rules
└── README.md                     # Project documentation
```



---

## Installation & Setup

### Prerequisites
- Python 3.8 or higher
- Node.js 14 or higher
- MySQL 5.7 or higher
- Git

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/keshavkeshavhr-svg/patient-admission-management.git
   cd patient-admission-management
   ```

2. **Create and activate virtual environment**
   ```bash
   cd backend
   python -m venv venv

   # Windows
   venv\Scripts\activate

   # Mac/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure MySQL Database**
   
   Open MySQL command line or MySQL Workbench and run:
   ```sql
   CREATE DATABASE patient_management_db;
   CREATE USER 'patient_admin'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON patient_management_db.* TO 'patient_admin'@'localhost';
   FLUSH PRIVILEGES;
   ```

5. **Update Django database settings**
   
   Open `backend/patient_management/settings.py` and update the DATABASES section:
   ```python
   DATABASES = {
       'default': {
           'ENGINE': 'django.db.backends.mysql',
           'NAME': 'patient_management_db',
           'USER': 'patient_admin',
           'PASSWORD': 'your_password',  # Use your actual password
           'HOST': 'localhost',
           'PORT': '3306',
       }
   }
   ```

6. **Run migrations**
   ```bash
   python manage.py migrate
   ```

7. **Create superuser (optional)**
   ```bash
   python manage.py createsuperuser
   ```
   Follow the prompts to create an admin account.

8. **Start Django server**
   ```bash
   python manage.py runserver
   ```
   Backend will run at `http://127.0.0.1:8000/`
   
   ✅ You should see: "Starting development server at http://127.0.0.1:8000/"

### Frontend Setup

1. **Open a new terminal** (keep the backend server running)

2. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```
   This will install all required React packages.

4. **Start React development server**
   ```bash
   npm start
   ```
   Frontend will run at `http://localhost:3000/`
   
   ✅ Browser will automatically open with the application

### Verify Installation

1. **Backend Check**: Visit `http://127.0.0.1:8000/api/patients/` - You should see the Django REST Framework browsable API
2. **Frontend Check**: Visit `http://localhost:3000/` - You should see the Patient Dashboard
3. **Connection Test**: Try adding a new patient from the frontend

---

## API Endpoints

Base URL: http://127.0.0.1:8000/api/

Method	Endpoint	Description
GET	/patients/	Get all patients
POST	/patients/	Create new patient
GET	/patients/{id}/	Get single patient
PUT	/patients/{id}/	Update patient (full)
PATCH	/patients/{id}/	Update patient (partial)
DELETE	/patients/{id}/	Delete patient
POST	/patients/{id}/discharge/	Discharge patient
Query Parameters
Search: ?search=name
Filter by Ward: ?ward=ICU
Filter by Department: ?department=Cardiology
Filter by Doctor: ?doctor=Dr. Sharma
Filter by Status: ?status=Admitted
Multiple filters: ?ward=ICU&status=Admitted

## Screenshots

### Dashboard View
![Dashboard](screenshots/dashboard.png)

### Add Patient Form
![Add Patient](screenshots/add-patient.png)

### Edit Patient Form
![Edit Patient](screenshots/edit-patient.png)

### Search Functionality
![Search](screenshots/search.png)

### Filter Functionality
![Filter](screenshots/filter.png)

### Mobile View
![Mobile View](screenshots/mobile-view.png)


## Validation Rules

Name
Required field
Must contain only letters, spaces, and periods
Example: "John Doe", "Dr. Smith"
Age
Required field
Must be a number between 0 and 120
Gender
Required field
Must select from: Male, Female, Other
Ward
Required field
Options: General Ward, ICU, Private Ward, Emergency Ward, Pediatric Ward
Department
Required field
Options: Cardiology, Neurology, Orthopedics, Pediatrics, General Medicine, Surgery, Emergency
Doctor
Required field
Options: Dr. Sharma, Dr. Patel, Dr. Kumar, Dr. Singh, Dr. Reddy, Dr. Gupta, Dr. Mehta
Admission Date
Required field
Must be today's date or a past date
Cannot be a future date
Status
Options: Admitted, Discharged
Defaults to "Admitted" for new patients

## Deployment
Frontend (Vercel/Netlify)
Build command: npm run build
Publish directory: build
Environment variables: Set REACT_APP_API_URL to backend URL
Backend (Render/Railway/PythonAnywhere)
Python version: 3.13
Build command: pip install -r requirements.txt
Start command: gunicorn patient_management.wsgi:application
Environment variables: Database credentials, SECRET_KEY, ALLOWED_HOSTS
👨‍💻 Developer
Keshav H R

GitHub: @keshavkeshavhr-svg
Email: keshavkeshavhr@gmail.com
📄 License
This project is developed as part of the DScribe Full Stack Developer Internship selection process.

🙏 Acknowledgments
DScribe | Unriddle Technologies Pvt Ltd - For the internship opportunity
Django Documentation - https://docs.djangoproject.com/
React Documentation - https://react.dev/
📝 Notes
Login/signup functionality is NOT included (as per requirements)
All data is stored persistently in MySQL database
Frontend validation matches backend validation rules
CORS is configured to allow frontend-backend communication
Responsive design tested on multiple devices
Last Updated: December 15, 2026



---