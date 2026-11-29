# TechNest Backend

## 1. Project Description

TechNest is an e-commerce application backend built with Node.js and Express.js. It provides REST API endpoints for product management, user authentication, and shopping cart and wishlist operations.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Google OAuth 2.0
- express-rate-limit

## 3. Database Models

### Product

Stores product information:

- `name`
- `description`
- `price`
- `category`
- `imageUrl`
- `stock`
- `specs`

### User

Stores user and authentication information:

- `name`
- `email`
- `password`
- `googleId`
- `cart`
- `wishlist`

## 4. API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a user |
| POST | `/api/auth/login` | Public | Log in |
| GET | `/api/auth/google` | Public | Start Google authentication |
| GET | `/api/auth/google/callback` | Public | Handle Google authentication callback |
| GET | `/api/products` | Public | Get all products |
| GET | `/api/products/:id` | Public | Get a product by ID |
| POST | `/api/products` | JWT Required | Create a product |
| PUT | `/api/products/:id` | JWT Required | Update a product |
| DELETE | `/api/products/:id` | JWT Required | Delete a product |
| GET | `/api/user/me` | JWT Required | Get user information |
| PUT | `/api/user/cart` | JWT Required | Update shopping cart |
| PUT | `/api/user/wishlist` | JWT Required | Update wishlist |
| GET | `/api/health` | Public | Check API status |

## 5. Authentication and Security

- User passwords are hashed using bcryptjs before being stored.
- JWT tokens are generated after successful login.
- Tokens contain the authenticated user's ID and expire after one day.
- Protected routes require a valid JWT in the request header:

  `Authorization: Bearer YOUR_TOKEN`

- Authentication middleware verifies tokens before granting access to protected routes.
- Google OAuth 2.0 is supported.
- Rate limiting protects the API against excessive requests:
  - General API: 100 requests per 15 minutes.
  - Login endpoint: 5 requests per 15 minutes.

## 6. Installation and Execution

Clone the repository, then navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory and configure the environment variables.

Start the development server:

```bash
npm run dev
```

Or start the server normally:

```bash
npm start
```

The backend runs locally at:

`http://localhost:3000`

## 7. Environment Configuration

The backend uses MongoDB Atlas for database storage.

Create a `.env` file using the following variables:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback
FRONTEND_URL=http://localhost:5173
```
