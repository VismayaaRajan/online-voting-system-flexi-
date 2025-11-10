 Online Voting System

The Online Voting System is a fullstack web application built using HTML, CSS, JavaScript, Node.js, Express, and MongoDB.  
It allows users to register, log in, and cast votes securely in available elections.  
Admins can create and manage elections and view the overall voting data.



 Features

 User Registration and Login (JWT Authentication)
 Rolebased Access (Admin and Voter)
 Admin can Create and Manage Elections
 Users can View Elections and Cast Votes (one vote per user)
 Prevention of Duplicate Voting
 Responsive Frontend (HTML, CSS, JS)
 MongoDB Integration for Persistent Data
 Clean Folder Structure (Frontend and Backend Separation)



 Tech Stack

Frontend: HTML, CSS, JavaScript  
Backend: Node.js, Express.js  
Database: MongoDB Atlas  
Authentication: JWT (JSON Web Token)  
Environment: dotenv



 Project Structure


onlinevotingsystem/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── elections.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── utils/
│   │   └── generateToken.js
│   └── seedAdmin.js
│
├── frontend/
│   ├── assets/
│   │   └── styles.css
│   ├── index.html
│   ├── login.html
│   ├── signup.html
│   ├── admin.html
│   └── election.html
│
└── README.md

 Setup Instructions

 1.Clone the Repository
bash
git clone https://github.com/<yourusername>/onlinevotingsystem.git
cd onlinevotingsystem


 2.Install Dependencies
bash
cd backend
npm install


 3.Create a .env File
Inside the backend folder, create a .env file and add:

MONGO_URI=mongodb+srv://<yourclusterurl>
JWT_SECRET=your_jwt_secret
PORT=5000


 4.Seed the Admin
Run the following command to create an initial admin account:
bash
node seedAdmin.js


Default Credentials:

Email: admin@example.com
Password: Admin@123


 5.Run the Server
bash
npm run dev

The backend will start on http://localhost:5000

 6.Open the Frontend
Open frontend/index.html using Live Server in VS Code (or use python m http.server 8000 in the frontend folder).



 Admin Credentials

| Email | Password |
| admin@example.com | Admin@123 |

Use the above credentials to log in as an admin.



 Learning Highlights

 JWTbased Authentication  
 RESTful API Design using Express  
 Secure MongoDB Atlas Connection  
 Frontend and Backend Integration  
 Rolebased Access Control  
 Responsive UI Design

 Contributing

Contributions and improvements are welcome.  
Fork the repository and submit a pull request for review.



 License

This project was created for educational and demonstration purposes.  
You may modify or reuse it for learning or academic use.



 Author

Vismayaa Rajan  
GitHub: [https://github.com/yourusername]
