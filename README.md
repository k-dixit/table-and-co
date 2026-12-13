# Table & Co. — Restaurant Ordering Platform

A restaurant ordering project featuring a **React frontend for Burger District**, an **Express.js REST API**, and **MongoDB**. The repository also contains the earlier vanilla HTML/CSS/JavaScript multi-brand website.

The React application was built to demonstrate practical React fundamentals, including hooks, component composition, routing, Context API, forms, and API integration.

## Project Overview

| Part | Technology | Purpose |
| --- | --- | --- |
| React frontend (`client/`) | React, Vite, React Router, Axios, CSS | Burger District menu and interactive ordering demo |
| Backend (`server/`) | Node.js, Express.js, Mongoose | Menu, user, order and admin APIs |
| Database | MongoDB | Menu items, users and orders |
| Legacy frontend | HTML, CSS, vanilla JavaScript | Original multi-restaurant website |

> **Current React scope:** Burger District only. The original project also includes Pizza Palace and Brew Bazaar, but those brands have not been migrated into the React UI.

## React Frontend Features

- **Dynamic menu:** Retrieves Burger District menu items from the backend using Axios.
- **Category filters:** Burgers, Fries, Drinks and Shakes, with URL-based category navigation.
- **Shopping cart:** Add items, adjust quantities, remove products and calculate subtotals using React Context API.
- **Slide-out cart drawer:** Interactive drawer with overlay and quantity controls.
- **Checkout demo:** Controlled form inputs and client-side validation.
- **Order confirmation demo:** Displays an order reference, customer information and order summary.
- **Login / signup demo:** Popup modal with input validation and a simulated logged-in navbar state.
- **React Router:** Home, category, checkout, confirmation and fallback routes; nested routes with a shared layout.
- **Responsive styling:** Dark Burger District theme with gold accents.

**Demo limitations:** React login/signup does not authenticate with the backend or create user accounts. React checkout does not process payments or persist orders. The cart and simulated login state are held in React memory and may reset on refresh. These are frontend demonstrations, not production-ready authentication or checkout flows.

## React Concepts Demonstrated

| Concept | Example |
| --- | --- |
| Functional components and JSX | Navbar, Hero, FeaturedMenu, Footer |
| `useState` | Filters, modal visibility, forms and UI state |
| `useEffect` | Menu API request |
| Props | Cart drawer, authentication modal and checkout callbacks |
| Context API / `useContext` | Shared cart state |
| Conditional rendering | Drawers, forms, loading/error messages and confirmation |
| Lists and keys | Menu cards and cart items |
| Controlled forms | Checkout and login/signup inputs |
| React Router | `BrowserRouter`, `Routes`, `Route`, `useNavigate`, `useParams`, `Outlet` |
| Axios | Fetching menu data from Express |

## Backend Capabilities

The existing Express/MongoDB backend includes:

- Menu retrieval and administration endpoints.
- User registration and login with password hashing and JWT-based authentication.
- Protected endpoints and administrator authorization.
- Menu image uploads using Multer.
- Order creation and retrieval, with server-side price calculation.

These backend capabilities belong to the broader project; **the current React demo does not connect its simulated authentication or checkout flows to them**.

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB (running locally or configured through the backend)
- Git (optional)

### 1. Clone the repository

```bash
git clone https://github.com/k-dixit/table-and-co.git
cd table-and-co
```

### 2. Start the backend

```bash
cd server
npm install
```

Configure the backend environment variables for your MongoDB connection and authentication secrets according to your server configuration. **Never commit real `.env` files or credentials.**

Then run the backend using the script defined in `server/package.json`, for example:

```bash
npm run dev
```

If there is no `dev` script, use the appropriate start script. The React frontend expects the API at `http://localhost:5000`.

### 3. Start the React frontend

In a second terminal, from the repository root:

```bash
cd client
npm install
npm run dev
```

Open the local address shown by Vite (typically `http://localhost:5173`).

### Menu API

The React frontend requests:

```http
GET http://localhost:5000/api/menu?restaurant=burger
```

The backend returns menu records from MongoDB. Ensure the backend permits requests from the Vite development origin through CORS.

## React Application Flow

```text
Home / Burger District Menu
    |
    +-- Category filters --> /menu/:category
    |
    +-- Add to Cart --> Cart Context --> Cart Drawer
    |                                    |
    |                                    +--> /checkout
    |                                            |
    |                                            +--> Form validation
    |                                            +--> /order-success (demo)
    |
    +-- Login / Signup modal (demo)
```

## Project Structure

```text
client/
  public/assets/burger/       # Burger District product images
  src/
    components/
      AuthModal.jsx
      CartDrawer.jsx
      Checkout.jsx
      OrderConfirmation.jsx
    context/
      CartContext.jsx
    App.jsx
    App.css
    main.jsx

server/
  config/
  middleware/
  models/
  routes/
  scripts/
  server.js

# Additional files/folders contain the original vanilla JS frontend.
```

## Notes

- The React frontend focuses on Burger District and is intended for learning and evaluation.
- The legacy multi-brand website and backend may support features not yet connected to React.
- Keep `node_modules/`, `.env` files, secrets and generated build output out of Git.
- Check asset paths and backend configuration when moving the project to another machine.


## Contributors

Table & Co. was developed as a collaborative university project.

| Name | GitHub Profile |
|------|----------------|
| Keshav Dixit | [@k-dixit](https://github.com/k-dixit) |
| Priyanjal Rana | [@Priyanjal](https://github.com/priyanjal-ai) |
| Team Member 3 | [@aasthaguptaa06](https://github.com/aasthaguptaa06)|

### Team Contributions

- Frontend development and UI/UX design
- Backend API development and database integration
- React implementation, testing and documentation


## License

Licensed under the [MIT License](LICENSE).
