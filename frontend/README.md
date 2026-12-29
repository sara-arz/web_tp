# TechNest Frontend

## Technologies Used

- React.js, JavaScript and Redux Toolkit
- HTML5 and CSS3
- Vite

## Main Components

| Component     | Description                                  |
| ------------- | -------------------------------------------- |
| Header        | Navigation, search, cart and wishlist access |
| Hero          | Homepage introduction                        |
| Categories    | Displays product categories                  |
| ProductGrid   | Displays and sorts products                  |
| ProductDetail | Displays individual product information      |
| Cart          | Manages shopping cart items                  |
| Auth          | Handles user authentication                  |

## Features

- Browse, search and filter products.
- Sort products by price and name.
- View product details.
- Register, log in, or authenticate with Google.
- Manage cart and wishlist, saved for authenticated users.
- Switch between light and dark themes.
- Responsive user interface.

## Installation and Running

Start the [backend](../backend/README.md) first. Create a `.env` file in `frontend/`:

```env
VITE_API_URL=http://localhost:3000/api
```

Then, in another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.
