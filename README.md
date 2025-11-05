# 🩸 Blood Bank Management System

A comprehensive web application designed to facilitate communication between blood donors and receivers in Myanmar. This system enables users to register as donors, submit blood donation forms, and allows receivers to request blood from available donors.

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### User Features
- **User Registration & Authentication**: Secure user registration and login system
- **Blood Request**: Users can request specific blood types with detailed information
- **Blood Donation**: Register to donate blood with personal information
- **Camp Management**: View available blood donation camps
- **Appointment Booking**: Schedule appointments for blood donation
- **Profile Management**: Update personal information and profile picture
- **Contact System**: Email integration for communication

### Admin Features
- **Admin Dashboard**: Comprehensive overview of system statistics
- **User Management**: View and manage all registered users
- **Camp Management**: Create, update, and delete blood donation camps
- **Request Management**: View and manage blood requests
- **Donation Management**: Track and manage blood donations
- **Profile Management**: Admin profile customization

### General Features
- **Responsive Design**: Fully responsive UI that works on all devices
- **Modern UI/UX**: Built with Tailwind CSS and Framer Motion animations
- **Image Upload**: Support for profile and camp image uploads
- **Real-time Updates**: Dynamic content updates without page refresh
- **Secure Authentication**: Password hashing with bcrypt

## 🛠 Technology Stack

### Frontend
- **React 18.2.0** - UI library
- **Vite 5.2.0** - Build tool and dev server
- **React Router DOM 6.23.1** - Client-side routing
- **Tailwind CSS 3.4.3** - Utility-first CSS framework
- **Framer Motion 11.2.10** - Animation library
- **Axios 1.7.2** - HTTP client
- **React Icons 5.2.1** - Icon library
- **Flowbite React 0.9.0** - UI component library
- **EmailJS 4.3.3** - Email service integration
- **Notistack 3.0.1** - Toast notifications
- **Date-fns 3.6.0** - Date utility library

### Backend
- **Node.js** - Runtime environment
- **Express 4.19.2** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose 8.4.0** - MongoDB object modeling
- **bcrypt 5.1.1** - Password hashing
- **Multer 1.4.5** - File upload handling
- **CORS 2.8.5** - Cross-origin resource sharing
- **Body-parser 1.20.2** - Request body parsing

## 📁 Project Structure

```
blood-bank-management-system/
├── backend/
│   ├── config.js              # Configuration (PORT, MongoDB URL)
│   ├── index.js               # Express server entry point
│   ├── models/                # Mongoose models
│   │   ├── adminModel.js      # Admin schema
│   │   ├── appointmentModel.js # Appointment schema
│   │   ├── campModel.js       # Camp schema
│   │   └── userModel.js       # User schema
│   ├── routes/                # API routes
│   │   ├── adminRoutes.js     # Admin endpoints
│   │   ├── appointmentRoutes.js # Appointment endpoints
│   │   ├── campRoutes.js      # Camp endpoints
│   │   └── userRoutes.js      # User endpoints
│   ├── uploads/               # Uploaded files (images)
│   └── package.json           # Backend dependencies
│
├── frontend/
│   ├── public/                # Static assets
│   ├── src/
│   │   ├── assets/            # Images and static files
│   │   ├── components/        # React components
│   │   │   ├── admin/         # Admin components
│   │   │   │   ├── Camps.jsx
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── Donate.jsx
│   │   │   │   ├── InsertCamp.jsx
│   │   │   │   ├── Profile.jsx
│   │   │   │   ├── Request.jsx
│   │   │   │   ├── UpdateCamp.jsx
│   │   │   │   └── Userlist.jsx
│   │   │   ├── home/          # Home page components
│   │   │   │   ├── AboutUs.jsx
│   │   │   │   ├── Backgroud.jsx
│   │   │   │   ├── BloodRequest.jsx
│   │   │   │   ├── ContactUs.jsx
│   │   │   │   ├── Intro.jsx
│   │   │   │   ├── Places.jsx
│   │   │   │   ├── PolicyPage.jsx
│   │   │   │   └── Process.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── FullNavbar.jsx
│   │   │   └── Spiner.jsx
│   │   ├── context/           # React Context providers
│   │   │   ├── AdminContext.jsx
│   │   │   └── UserContext.jsx
│   │   ├── pages/             # Page components
│   │   │   ├── Admin.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── AdminRegister.jsx
│   │   │   ├── Home.jsx
│   │   │   └── Register.jsx
│   │   ├── App.jsx            # Main app component
│   │   ├── main.jsx          # React entry point
│   │   └── index.css         # Global styles
│   ├── package.json          # Frontend dependencies
│   └── vite.config.js        # Vite configuration
│
└── README.md                 # This file
```

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local or MongoDB Atlas account)
- **Git**

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/Tommela/blood-bank-management-system.git
cd blood-bank-management-system
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## ⚙️ Configuration

### Backend Configuration

1. Open `backend/config.js` and update the MongoDB connection string:

```javascript
export const mogoDBURL = 'your-mongodb-connection-string'
```

For MongoDB Atlas, use:
```
mongodb+srv://username:password@cluster.mongodb.net/blood-bank?retryWrites=true&w=majority
```

2. Set the PORT (default is 5001):

```javascript
export const PORT = process.env.PORT || 5001;
```

### Frontend Configuration

If you need to change the backend API URL, update the base URL in your API calls (typically in context files or API utility files).

## 💻 Usage

### Running the Development Server

1. **Start the Backend Server**:

```bash
cd backend
npm run dev
```

The backend server will run on `http://localhost:5001`

2. **Start the Frontend Development Server**:

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173` (or the port Vite assigns)

### Building for Production

1. **Build the Frontend**:

```bash
cd frontend
npm run build
```

2. **Start the Backend in Production**:

```bash
cd backend
npm start
```

## 📡 API Endpoints

### User Routes (`/users`)
- `POST /users/register` - Register a new user
- `POST /users/login` - User login
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user
- `POST /users/:id/upload` - Upload user profile image

### Admin Routes (`/admins`)
- `POST /admins/register` - Register a new admin
- `POST /admins/login` - Admin login
- `GET /admins/:id` - Get admin by ID
- `PUT /admins/:id` - Update admin
- `POST /admins/:id/upload` - Upload admin profile image

### Camp Routes (`/camps`)
- `GET /camps` - Get all camps
- `GET /camps/:id` - Get camp by ID
- `POST /camps` - Create a new camp
- `PUT /camps/:id` - Update camp
- `DELETE /camps/:id` - Delete camp
- `POST /camps/:id/upload` - Upload camp image

### Appointment Routes (`/appointments`)
- `GET /appointments` - Get all appointments
- `GET /appointments/:id` - Get appointment by ID
- `POST /appointments` - Create a new appointment
- `PUT /appointments/:id` - Update appointment
- `DELETE /appointments/:id` - Delete appointment

## 🎨 Key Features Explained

### User Registration
Users can register with:
- Name, email, password
- Age, gender, phone number
- Profile picture upload

### Blood Request System
- Users can submit blood requests with:
  - Required blood type
  - Hospital/location information
  - Additional comments
  - Contact information

### Camp Management
- Admins can create and manage blood donation camps
- Each camp includes:
  - Name and location
  - Description
  - Contact information
  - Camp image

### Appointment System
- Users can book appointments for blood donation
- Track appointment status and history
- Admin can manage and update appointments

## 🔒 Security Features

- Password hashing using bcrypt
- CORS configuration for secure API access
- Input validation and sanitization
- Secure file upload handling

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Tommela**
- GitHub: [@Tommela](https://github.com/Tommela)

## 🙏 Acknowledgments

- Built with the MERN stack
- UI components inspired by modern design principles
- Special thanks to all contributors and the open-source community

## 📞 Support

For support, email [your-email] or create an issue in the GitHub repository.

---

**Note**: Remember to set up your MongoDB connection string and configure environment variables before running the application.

