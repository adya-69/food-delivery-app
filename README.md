## Food Delivery Web App (Zomato-like)

Vanilla JS frontend + Node/Express backend + MongoDB (Mongoose).

### Features
- **Auth**: JWT login/register, bcrypt password hashing, logout (client-side token removal)
- **Restaurants**: list, search/filter, details + menu
- **Cart**: add/update qty/remove, totals + delivery fee
- **Checkout**: address + payment method, place order
- **Orders**: order history + status
- **Reviews**: add/update review, rating aggregation
- **Favorites**: save/unsave restaurants
- **Admin APIs**: add restaurants/menu items, list orders, update order status

---

## 1) Prerequisites
- Node.js (LTS recommended)
- MongoDB local OR MongoDB Atlas connection string

---

## 2) Setup backend
Open a terminal:

```powershell
cd "food-delivery-app/backend"
npm install
```

Create your environment file:

- Copy `.env.example` → `.env`
- Update values (especially `JWT_SECRET` and `MONGO_URI`)

Seed dummy restaurants/menu:

```powershell
npm run seed
```

Start the API:

```powershell
npm run dev
```

Backend runs at `http://localhost:5000` and health check at `GET /health`.

---

## 3) Run frontend
Use any static server (recommended: VS Code Live Server).

If you want a CLI option:

```powershell
cd "food-delivery-app/frontend"
npx http-server -p 5500
```

Open `http://127.0.0.1:5500/index.html`.

---

## 4) MongoDB connection
### Local MongoDB
Use:

```env
MONGO_URI=mongodb://127.0.0.1:27017/food_delivery_app
```

### MongoDB Atlas
Use:

```env
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/food_delivery_app?retryWrites=true&w=majority
```

---

## 5) Admin notes
To enable admin endpoints:
- Register a user.
- In MongoDB, set that user document `isAdmin: true`
- Login again to get a token; admin routes require it.

