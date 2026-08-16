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

