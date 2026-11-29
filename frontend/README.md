# TechNest Frontend

## Technologies Used

- React.js
- JavaScript
- Redux Toolkit
- CSS3
- HTML5
- Vite

## Main Components

| Component | Description |
|---|---|
| Header | Navigation, search, cart and wishlist access |
| Hero | Homepage introduction |
| Categories | Displays product categories |
| ProductGrid | Displays and sorts products |
| ProductDetail | Displays individual product information |
| Cart | Manages shopping cart items |
| Auth | Handles user authentication |

## Features

- Browse products retrieved from MongoDB through the backend API.
- Search and filter products.
- Sort products by price and name.
- View product details.
- Register and log in.
- Authenticate using Google OAuth.
- Add and remove cart items.
- Manage wishlist items.
- Persist cart and wishlist data for authenticated users.
- Switch between light and dark themes.
- Responsive user interface.

## Screenshots

![TechNest application](screenshots/technest.gif)

## Installation and Running

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account

### 1. Clone the repository

```bash
git clone https://github.com/sara-arz/web_tp.git
cd web_tp
```

### 2. Install and start the backend

```bash
cd backend
npm install
```

Configure the backend `.env` file using `backend/.env.example`, then start the server:

```bash
npm run dev
```

The backend runs at `http://localhost:3000`.

### 3. Install and start the frontend

Open another terminal:

```bash
cd web_tp/frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

## Backend Documentation

For backend setup, database models, API endpoints, and authentication details, see [`backend/README.md`](../backend/README.md).

For general project information, see the [root README](../README.md).
