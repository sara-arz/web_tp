# TechNest – E-commerce Application

- **Student Name:** Arzim Sara

## 2. Application Description

TechNest is a full-stack e-commerce application for browsing and managing technology products. Users can create accounts, log in, browse products, and manage their shopping carts and wishlists.

The application uses React for the frontend and Node.js with Express for the backend, connected to a MongoDB database.

## 3. Technologies Used

- **Frontend:** React, Vite, Redux Toolkit, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, bcryptjs, Google OAuth 2.0
- **Testing:** Postman
- **Version Control:** Git, GitHub

## 4. Database Models

The application contains two main MongoDB models:

### Product
- `name`: Product name
- `description`: Product description
- `price`: Product price
- `category`: Product category
- `imageUrl`: Product image
- `stock`: Available quantity
- `specs`: Technical specifications

### User
- `name`: User's name
- `email`: Unique email address
- `password`: Hashed password
- `googleId`: Google account identifier
- `cart`: Shopping cart items
- `wishlist`: Saved product references

Both models include creation and update timestamps.

## 5. API Endpoints and Access Requirements

Base URL: `http://localhost:3000`

### Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/google` | Public |
| GET | `/api/auth/google/callback` | Public |

### Products

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/products` | Public |
| GET | `/api/products/:id` | Public |
| POST | `/api/products` | JWT Required |
| PUT | `/api/products/:id` | JWT Required |
| DELETE | `/api/products/:id` | JWT Required |

### User Data

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/user/me` | JWT Required |
| PUT | `/api/user/cart` | JWT Required |
| PUT | `/api/user/wishlist` | JWT Required |

### Health Check

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/health` | Public |

## 6. JWT Authentication Mechanism

1. Users register with their name, email, and password.
2. Passwords are hashed using bcryptjs before storage.
3. During login, the submitted password is compared with the stored hash.
4. After successful authentication, the server generates a JWT containing the user's ID.
5. The token is signed using a secret key stored in the environment variables and expires after one day.
6. The frontend sends the token with protected requests using:

```http
Authorization: Bearer YOUR_TOKEN
```

7. Authentication middleware verifies the token before allowing access to protected endpoints.

Google OAuth authentication is also supported and generates a JWT after successful authentication.

## 7. Installation and Running Instructions

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The backend runs on `http://localhost:3000` and the frontend normally runs on `http://localhost:5173`.

## 8. MongoDB and Environment Configuration

The application uses MongoDB Atlas.

1. Create a MongoDB Atlas cluster.
2. Configure database credentials and network access.
3. Obtain the MongoDB connection string.
4. Create a `.env` file inside the backend directory.

Backend `.env`:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback
FRONTEND_URL=http://localhost:5173
```

Frontend `.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Replace the placeholder values with your actual configuration.

