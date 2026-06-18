import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: String, required: true },
    tag: { type: String, default: "" }
  },
  { _id: false }
);

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    quote: { type: String, required: true }
  },
  { _id: false }
);

const gallerySchema = new mongoose.Schema(
  {
    alt: { type: String, required: true },
    url: { type: String, required: true }
  },
  { _id: false }
);

const businessSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    tagline: { type: String, required: true },
    description: { type: String, required: true },
    phone: { type: String, required: true },
    whatsapp: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
    hours: { type: String, required: true },
    mapEmbedUrl: { type: String, required: true },
    heroImage: { type: String, required: true },
    stats: [{ label: String, value: String }],
    services: [serviceSchema],
    testimonials: [testimonialSchema],
    gallery: [gallerySchema]
  },
  { timestamps: true }
);

export const Business = mongoose.model("Business", businessSchema);
