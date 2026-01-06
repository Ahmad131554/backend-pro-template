import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { apiResponse } from "../utils/apiResponse";
import * as adminService from "../services/admin.service";
import { ContentPageType } from "../interfaces/content.interface";
import ApiError from "../utils/ApiError";
import { HTTP_STATUS } from "../constants";

// ===========================================
// ============CONTENT MANAGEMENT=============
// ===========================================

// PUT /api/admin/content/:type - Update content page (admin only)
export const updateContentPage = asyncHandler(
  async (req: Request, res: Response) => {
    const { type } = req.params;
    const { title, content } = req.body;

    // Validate content type
    if (!Object.values(ContentPageType).includes(type as ContentPageType)) {
      throw new ApiError(HTTP_STATUS.BAD_REQUEST, "Invalid content type");
    }

    // Validate that at least one field is provided
    if (!title && !content) {
      throw new ApiError(
        HTTP_STATUS.BAD_REQUEST,
        "At least one field (title or content) is required"
      );
    }

    const updatedContent = await adminService.updateContentPage(
      type as ContentPageType,
      { title, content }
    );

    res
      .status(200)
      .json(
        apiResponse(200, updatedContent, `${type} content updated successfully`)
      );
  }
);

// POST /api/admin/seed-content - Seed all content pages (admin only)
export const seedContentPages = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await adminService.seedContentPages();

    res
      .status(201)
      .json(apiResponse(201, result, "Content pages seeding completed"));
  }
);
