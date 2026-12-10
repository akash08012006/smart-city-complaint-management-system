# Smart City Complaint Management System

A web-based application that helps citizens report civic issues and track complaint status, while administrators manage complaints and update their progress.

## PROJECT LIVE LINK
https://smart-city-complaint-management-system-1-f6z8.onrender.com

## Features

### Citizen
- Citizen registration and login
- Citizen dashboard
- Submit complaints
- Track submitted complaints
- View complaint status

### Admin
- Secure admin login
- View all citizen complaints
- Dashboard statistics
- Search complaints
- Filter complaints by status
- Update complaint status

## Technologies Used

| Area | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT |
| Password Security | bcryptjs |
| Development | VS Code, Nodemon |

## Project Structure

```text
Smart city complaint management system/
│
├── frontend/
│   ├── index.html
│   ├── test.html
│   ├── register.html
│   ├── complaint.html
│   ├── tracking.html
│   └── admin.html
│
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── complaintController.js
│   │   └── adminController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Complaint.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── complaintRoutes.js
│   │   └── adminRoutes.js
│   │
│   ├── createAdmin.js
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd "Smart city complaint management system"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Replace the placeholder values with your own configuration. Never publish your `.env` file.

### 4. Start the Application

```bash
npm run dev
```

Open the application:

```text
http://localhost:5000
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a citizen |
| POST | `/api/auth/login` | Login |

### Citizen Complaints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/complaints/submit` | Submit a complaint |
| GET | `/api/complaints/my-complaints` | View own complaints |

### Admin

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/all` | View all complaints |
| PUT | `/api/admin/update/:id` | Update complaint status |

Protected endpoints require a valid JWT token. Admin endpoints additionally require the admin role.

## Complaint Status

- **Pending** – Complaint submitted and waiting for action.
- **In Progress** – Complaint is being handled.
- **Resolved** – Complaint has been resolved.

## Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Citizen and admin roles are separated.
- Admin API routes are protected using authentication and role-checking middleware.
- Environment secrets must not be committed to GitHub.

## Future Enhancements

- Email notifications for complaint updates
- Complaint image uploads
- Location mapping
- Complaint status history
- Analytics and reports

## Author

**Dharshini Mayavan**

Computer Science and Engineering Student

## License

This project is developed for educational purposes.
