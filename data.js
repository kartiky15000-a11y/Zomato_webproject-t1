// data.js: shared mock data. Load this BEFORE app.js on every page.

const img = (id, width = 600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=70`;

const FALLBACK_IMAGE =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#f3e4e6"/><text x="50%" y="50%" font-family="sans-serif" font-size="28" fill="#E23744" text-anchor="middle">Image unavailable</text></svg>'
  );

const CITIES = ["Indore", "Bhopal", "Mumbai", "Delhi"];

const CATEGORIES = [
  { name: "Biryani", image: img("1563379091339-03b21ab4a4f8", 200) },
  { name: "Pizza", image: img("1513104890138-7c749659a591", 200) },
  { name: "Burger", image: img("1568901346375-23c9450c58cd", 200) },
  { name: "Thali", image: img("1546833999-b9f581a1996d", 200) },
  { name: "Chinese", image: img("1585032226651-759b368d7246", 200) }
];


const dish = (id, name, price, isVeg, description, photo) => ({
  id, name, price, isVeg, description, image: img(photo, 300)
});

const RESTAURANTS = [
  {
    id: 1,
    name: "Nawabi Biryani House",
    cuisines: ["Biryani", "Mughlai"],
    rating: 4.5,
    deliveryTime: 28,
    costForTwo: 450,
    pureVeg: false,
    cities: ["Indore", "Bhopal", "Delhi"],
    address: "Vijay Nagar",
    image: img("1563379091339-03b21ab4a4f8", 900),
    menu: [
      dish(101, "Chicken Dum Biryani", 260, false, "Slow-cooked basmati rice with spiced chicken.", "1563379091339-03b21ab4a4f8"),
      dish(102, "Veg Hyderabadi Biryani", 200, true, "Mixed vegetables layered with saffron rice.", "1563379091339-03b21ab4a4f8"),
      dish(103, "Butter Chicken", 290, false, "Creamy tomato gravy with tandoori chicken.", "1603894584373-5ac82b2ae398"),
      dish(104, "Paneer Tikka", 220, true, "Char-grilled paneer with mint chutney.", "1567188040759-fb8a883dc6d8")
    ]
  },
  {
    id: 2,
    name: "Pizza Piazza",
    cuisines: ["Pizza", "Italian"],
    rating: 4.2,
    deliveryTime: 35,
    costForTwo: 500,
    pureVeg: false,
    cities: ["Indore", "Mumbai", "Delhi"],
    address: "New Palasia",
    image: img("1513104890138-7c749659a591", 900),
    menu: [
      dish(201, "Margherita Pizza", 199, true, "Tomato sauce, mozzarella and basil.", "1574071318508-1cdbab80d002"),
      dish(202, "Farmhouse Pizza", 299, true, "Capsicum, onion, tomato and mushroom.", "1513104890138-7c749659a591"),
      dish(203, "Chicken Pepperoni Pizza", 379, false, "Loaded with chicken pepperoni and cheese.", "1628840042765-356cda07504e"),
      dish(204, "Chocolate Cake Slice", 120, true, "Rich and moist chocolate dessert.", "1578985545062-69928b1d9587")
    ]
  },
  {
    id: 3,
    name: "Burger Junction",
    cuisines: ["Burger", "Fast Food"],
    rating: 3.9,
    deliveryTime: 22,
    costForTwo: 350,
    pureVeg: false,
    cities: ["Indore", "Bhopal", "Mumbai"],
    address: "Bhawarkua",
    image: img("1568901346375-23c9450c58cd", 900),
    menu: [
      dish(301, "Crispy Veg Burger", 99, true, "Vegetable patty with lettuce and mayo.", "1520072959219-c595dc870360"),
      dish(302, "Classic Chicken Burger", 159, false, "Juicy chicken patty with cheese.", "1568901346375-23c9450c58cd"),
      dish(303, "Double Patty Burger", 219, false, "Two patties with smoky sauce.", "1550547660-d9450f859349"),
      dish(304, "Peri Peri Fries", 110, true, "Crispy fries tossed in peri peri spice.", "1573080496219-bb080dd4f877")
    ]
  },
  {
    id: 4,
    name: "Rajwada Thali",
    cuisines: ["Thali", "North Indian"],
    rating: 4.6,
    deliveryTime: 30,
    costForTwo: 400,
    pureVeg: true,
    cities: ["Indore", "Bhopal"],
    address: "Rajwada",
    image: img("1546833999-b9f581a1996d", 900),
    menu: [
      dish(401, "Special Veg Thali", 249, true, "Dal, two sabzi, roti, rice and sweet.", "1546833999-b9f581a1996d"),
      dish(402, "Mini Thali", 149, true, "Dal, sabzi, roti and rice.", "1546833999-b9f581a1996d"),
      dish(403, "Paneer Butter Masala", 210, true, "Soft paneer in buttery tomato gravy.", "1585937421612-70a008356fbe"),
      dish(404, "Butter Naan Basket", 110, true, "Freshly baked naan with butter.", "1565557623262-b51c2513a641")
    ]
  },
];