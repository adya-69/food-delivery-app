require("dotenv").config();
const { connectDB } = require("../config/db");

const Restaurant = require("../models/Restaurant");
const MenuItem = require("../models/MenuItem");

const restaurants = [
  {
    name: "Spice Route Kitchen",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc500f?auto=format&fit=crop&w=1200&q=60",
    cuisine: "North Indian",
    deliveryTime: 28,
    rating: 4.4
  },
  {
    name: "Roma Pizza Co.",
    image: "https://images.unsplash.com/photo-1601924638867-3ec6f3d4c3e0?auto=format&fit=crop&w=1200&q=60",
    cuisine: "Italian",
    deliveryTime: 32,
    rating: 4.3
  },
  {
    name: "Tokyo Bento Box",
    image: "https://images.unsplash.com/photo-1541544181051-e46601c775f8?auto=format&fit=crop&w=1200&q=60",
    cuisine: "Japanese",
    deliveryTime: 25,
    rating: 4.5
  },
  {
    name: "Green Bowl Salads",
    image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=60",
    cuisine: "Healthy",
    deliveryTime: 22,
    rating: 4.2
  }
];

const menuByCuisine = {
  "North Indian": [
    { name: "Butter Chicken", category: "Recommended", price: 289 },
    { name: "Paneer Tikka", category: "Starters", price: 219 },
    { name: "Dal Makhani", category: "Recommended", price: 199 },
    { name: "Jeera Rice", category: "Rice", price: 129 }
  ],
  Italian: [
    { name: "Margherita Pizza", category: "Pizzas", price: 249 },
    { name: "Pepperoni Pizza", category: "Pizzas", price: 319 },
    { name: "Garlic Bread", category: "Sides", price: 149 },
    { name: "Pasta Alfredo", category: "Pasta", price: 269 }
  ],
  Japanese: [
    { name: "Chicken Katsu Bento", category: "Bento", price: 349 },
    { name: "Veg Sushi Roll", category: "Sushi", price: 279 },
    { name: "Miso Soup", category: "Soups", price: 99 },
    { name: "Teriyaki Chicken", category: "Bowls", price: 329 }
  ],
  Healthy: [
    { name: "Protein Salad Bowl", category: "Salads", price: 299 },
    { name: "Quinoa Veg Bowl", category: "Bowls", price: 279 },
    { name: "Greek Salad", category: "Salads", price: 249 }
  ]
};

async function run() {
  await connectDB(process.env.MONGO_URI);

  await MenuItem.deleteMany({});
  await Restaurant.deleteMany({});

  const createdRestaurants = await Restaurant.insertMany(restaurants);

  const menuItems = [];
  for (const r of createdRestaurants) {
    const items = menuByCuisine[r.cuisine] || [];
    for (const it of items) {
      menuItems.push({
        restaurantId: r._id,
        name: it.name,
        category: it.category,
        price: it.price,
        image: r.image
      });
    }
  }

  await MenuItem.insertMany(menuItems);

  console.log("Seed complete:", { restaurants: createdRestaurants.length, menuItems: menuItems.length });
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

