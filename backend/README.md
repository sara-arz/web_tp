# TechNest Backend

## Technologies Used

- Node.js and Express.js
- MongoDB Atlas and Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Google OAuth 2.0
- express-rate-limit

## Database Models

Both models include creation and update timestamps.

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

## API Endpoints

| Method | Endpoint                    | Access       | Description                           |
| ------ | --------------------------- | ------------ | ------------------------------------- |
| POST   | `/api/auth/register`        | Public       | Register a user                       |
| POST   | `/api/auth/login`           | Public       | Log in                                |
| GET    | `/api/auth/google`          | Public       | Start Google authentication           |
| GET    | `/api/auth/google/callback` | Public       | Handle Google authentication callback |
| GET    | `/api/products`             | Public       | Get all products                      |
| GET    | `/api/products/:id`         | Public       | Get a product by ID                   |
| POST   | `/api/products`             | JWT Required | Create a product                      |
| PUT    | `/api/products/:id`         | JWT Required | Update a product                      |
| DELETE | `/api/products/:id`         | JWT Required | Delete a product                      |
| GET    | `/api/user/me`              | JWT Required | Get cart and wishlist                 |
| PUT    | `/api/user/cart`            | JWT Required | Update shopping cart                  |
| PUT    | `/api/user/wishlist`        | JWT Required | Update wishlist                       |
| POST   | `/api/orders/checkout`      | JWT Required | Place an order and decrease stock     |
| GET    | `/api/health`               | Public       | Check API status                      |

## Authentication and Security

1. Passwords are hashed with bcryptjs before storage.
2. At login, the submitted password is compared with the stored hash.
3. The server returns a JWT containing the user's ID, which expires after one day. Google OAuth login also generates a JWT.
4. Protected requests send it in the header `Authorization: Bearer YOUR_TOKEN`, and middleware verifies it.

Rate limits: 100 requests per 15 minutes for the API, and 5 per 15 minutes for login.

## Installation and Execution

1. Create a MongoDB Atlas cluster, configure database credentials and network access, and copy the connection string.
2. Create a `.env` file in `backend/` (see `.env.example`):

   ```env
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback
   FRONTEND_URL=http://localhost:5173
   ```

3. Install and start:

   ```bash
   cd backend
   npm install
   npm run dev     # or: npm start
   ```

The backend runs at `http://localhost:3000`.
