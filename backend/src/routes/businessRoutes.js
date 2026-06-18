import express from "express";
import { Business } from "../models/Business.js";

export const businessRouter = express.Router();

businessRouter.get("/", async (_req, res, next) => {
  try {
    const business = await Business.findOne().lean();
    if (!business) {
      return res.status(404).json({ message: "Business profile not found. Run npm run seed." });
    }

    res.json(business);
  } catch (error) {
    next(error);
  }
});
