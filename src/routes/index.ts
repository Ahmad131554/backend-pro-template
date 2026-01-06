// src/routes/index.ts
import { Router } from "express";
import { authRoutes } from "./auth.routes";
import { userRoutes } from "./user.routes";
import { uploadRoutes } from "./upload.routes";
import { adminRoutes } from "./admin.routes";
import { contentRoutes } from "./content.routes";

export const routesV1 = Router();

routesV1.use("/auth", authRoutes);
routesV1.use("/user", userRoutes);
routesV1.use("/upload", uploadRoutes);
routesV1.use("/admin", adminRoutes);
routesV1.use("/content", contentRoutes);
