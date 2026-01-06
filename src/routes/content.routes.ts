import { Router } from "express";
import { contentController } from "../controllers/index";

export const contentRoutes = Router();

// Public routes - GET content pages (no authentication required)
contentRoutes.get("/:type", contentController.getContentPage);