import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { apiResponse } from "../utils/apiResponse";
import * as adminService from "../services/admin.service";
import { ContentPageType } from "../interfaces/content.interface";
import ApiError from "../utils/ApiError";
import { HTTP_STATUS } from "../constants";

// GET /api/v1/content/:type - Get content page (public)
export const getContentPage = asyncHandler(async (req: Request, res: Response) => {
  const { type } = req.params;
  
  // Validate content type
  if (!Object.values(ContentPageType).includes(type as ContentPageType)) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, "Invalid content type");
  }
  
  const content = await adminService.getContentPage(type as ContentPageType);
  
  if (!content) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, `${type} content not found`);
  }

  res
    .status(200)
    .json(apiResponse(200, content, `${type} content retrieved successfully`));
});