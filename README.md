# MERN Stack E-Commerce Backend

A full-stack E-Commerce application built using the MERN stack.
This project focuses on building and testing backend APIs for products, users, authentication, reviews, ratings, and admin functionality.

## Features

### User Features

- User registration and authentication
- User login
- View and update user profile
- Update password
- Reset password
- View available products
- Add reviews/comments on products
- Give ratings to products

### Product Features

- Create products
- Get all products
- Get a single product
- Update products
- Delete products
- View product reviews and ratings

### Admin Features

- Admin authentication
- Add and manage products
- View all users
- Delete users
- View product reviews and ratings
- Manage product-related data

## Tech Stack

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

### Testing

- Postman

### Frontend

- React.js

## Project Structure

```text
CRUD-MERN/
│
├── backend/
│   ├── config/
│   │   ├── config.env
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── productController.js
│   │   └── userController.js
│   │
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── catchAsyncError.js
│   │   └── error.js
│   │
│   ├── models/
│   │   ├── productModel.js
│   │   └── userModel.js
│   │
│   ├── routes/
│   │   ├── productRoute.js
│   │   └── userRoute.js
│   │
│   ├── utils/
│   │
│   ├── app.js
│   └── server.js
│
├── frontend/
│
├── package.json
└── package-lock.json


Backend Setup
1. Clone the Repository
git clone <your-repository-url>
2. Go to the Project Directory
cd CRUD-MERN
3. Install Dependencies
npm install
4. Configure Environment Variables

Create a config.env file inside the backend/config directory and add the required environment variables for:

MongoDB connection
JWT authentication
Server configuration
Other required application secrets

Do not upload your actual secrets or passwords to GitHub.

5. Start the Backend Server
npm start

or:

npm run dev
API Modules
User APIs

User-related APIs handle:

Registration
Login
Authentication
User profile
Password update/reset
User management
Product APIs

Product-related APIs handle:

Creating products
Fetching products
Fetching individual products
Updating products
Deleting products
Product reviews
Product ratings
Admin APIs

Admin functionality includes:

Managing products
Viewing users
Deleting users
Managing reviews and ratings
API Testing

All implemented backend APIs were tested using Postman.

The following functionality was tested:

User registration
User login
Authentication
Product CRUD operations
User CRUD operations
Profile update
Password update/reset
Product reviews
Comments
Product ratings
Admin operations
Authentication

Authentication is implemented using JWT-based authentication.

Protected routes require proper authentication before accessing user or admin-specific functionality.

Project Progress

This project is being developed as part of my learning and practice with the MERN Stack.

The initial backend implementation covers:

Backend setup
Database configuration
Authentication
User APIs
Product APIs
Reviews and ratings
Admin functionality
API testing with Postman

More features and frontend functionality will be added as the project progresses.

Author

Sania Raza

GitHub: https://github.com/Sania-Raza
