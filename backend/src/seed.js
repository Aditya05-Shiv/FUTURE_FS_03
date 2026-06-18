import "dotenv/config";
import { connectDb } from "./config/db.js";
import { Business } from "./models/Business.js";

const business = {
  name: "Bean & Bloom Cafe",
  tagline: "Fresh coffee, small-batch bakes, and a calmer table in the city.",
  description:
    "Bean & Bloom Cafe is a neighborhood spot for handcrafted coffee, warm bakery shelves, breakfast plates, and small celebrations. The website gives customers a quick way to explore the menu, check timings, find the location, and send catering or table inquiries.",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@beanandbloom.example",
  address: "22 Market Lane, Civil Lines, New Delhi",
  hours: "Mon-Sun: 8:00 AM - 10:30 PM",
  mapEmbedUrl: "https://www.google.com/maps?q=Connaught%20Place%20New%20Delhi&output=embed",
  heroImage:
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=80",
  stats: [
    { value: "4.8", label: "average customer rating" },
    { value: "35+", label: "fresh items served daily" },
    { value: "15 min", label: "average takeaway prep time" }
  ],
  services: [
    {
      title: "Signature Coffee",
      description: "Espresso, cappuccino, cold brew, pour-over, and seasonal house specials.",
      price: "From Rs. 120",
      tag: "Bestseller"
    },
    {
      title: "Bakery & Desserts",
      description: "Croissants, tea cakes, brownies, cookies, and celebration boxes baked daily.",
      price: "From Rs. 90",
      tag: "Fresh daily"
    },
    {
      title: "Breakfast Plates",
      description: "Sandwiches, smoothie bowls, eggs, pancakes, and quick workday meals.",
      price: "From Rs. 180",
      tag: "All day"
    },
    {
      title: "Catering Orders",
      description: "Coffee flasks, pastry trays, and snack boxes for office meetings and events.",
      price: "Custom quote",
      tag: "Pre-order"
    }
  ],
  testimonials: [
    {
      name: "Riya Mehta",
      role: "Regular customer",
      quote: "Their coffee is consistent, the staff remembers your order, and the place feels warm without being noisy."
    },
    {
      name: "Arjun Sethi",
      role: "Office manager",
      quote: "We ordered pastry boxes for a team event. Everything arrived neatly packed and tasted fresh."
    },
    {
      name: "Naina Kapoor",
      role: "Weekend visitor",
      quote: "The website makes it easy to check timings and menu highlights before bringing friends."
    }
  ],
  gallery: [
    {
      alt: "Cafe counter with coffee service",
      url: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80"
    },
    {
      alt: "Fresh croissants on a bakery tray",
      url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80"
    },
    {
      alt: "Breakfast and coffee table",
      url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"
    }
  ]
};

async function seed() {
  await connectDb();
  await Business.deleteMany({});
  await Business.create(business);
  console.log("Seeded business profile");
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
