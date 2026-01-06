import { Router } from "express";
import { authenticate } from "../middlewares/auth";
import { adminOnly } from "../middlewares/permit";
import { adminController } from "../controllers/index";

export const adminRoutes = Router();

// Protected routes - require admin authentication
adminRoutes.put(
  "/content/:type",
  authenticate,
  adminOnly,
  adminController.updateContentPage
);

// Seeding route - initialize all content pages (admin only)
adminRoutes.post("/seed-content", authenticate, adminOnly, adminController.seedContentPages);
