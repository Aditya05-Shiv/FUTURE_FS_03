import express from "express";
import { z } from "zod";
import { Inquiry } from "../models/Inquiry.js";

export const inquiryRouter = express.Router();

const inquirySchema = z.object({
  name: z.string().min(2).max(80),
  phone: z.string().min(7).max(20),
  email: z.string().email().optional().or(z.literal("")),
  interest: z.string().min(2).max(80),
  message: z.string().min(8).max(800)
});

inquiryRouter.post("/", async (req, res, next) => {
  try {
    const payload = inquirySchema.parse(req.body);
    const inquiry = await Inquiry.create(payload);
    res.status(201).json({
      message: "Inquiry received. The team will contact you soon.",
      inquiryId: inquiry._id
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Please check the form details.", issues: error.issues });
    }

    next(error);
  }
});

inquiryRouter.get("/", async (_req, res, next) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 }).limit(50).lean();
    res.json(inquiries);
  } catch (error) {
    next(error);
  }
});
