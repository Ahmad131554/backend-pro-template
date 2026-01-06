import PrivacyPolicy from "../models/privacyPolicy.model.js";
import TermsConditions from "../models/termsConditions.model.js";
import AboutUs from "../models/aboutUs.model.js";
import ApiError from "../utils/ApiError.js";
import { HTTP_STATUS } from "../constants/index.js";
import { ContentPageType, type IContentPage } from "../interfaces/content.interface.js";

// Helper function to get the correct model based on type
const getModelByType = (type: ContentPageType) => {
  switch (type) {
    case ContentPageType.PRIVACY_POLICY:
      return PrivacyPolicy;
    case ContentPageType.TERMS_CONDITIONS:
      return TermsConditions;
    case ContentPageType.ABOUT_US:
      return AboutUs;
    default:
      throw new ApiError(HTTP_STATUS.BAD_REQUEST, "Invalid content type");
  }
};

export const getContentPage = async (type: ContentPageType): Promise<IContentPage | null> => {
  const Model = getModelByType(type);
  const content = await Model.findOne();
  return content;
};

export const updateContentPage = async (
  type: ContentPageType,
  updateData: { title?: string; content?: string }
): Promise<IContentPage> => {
  const Model = getModelByType(type);
  
  // Find existing document or create new one
  let content = await Model.findOne();
  
  if (!content) {
    // Create new document if doesn't exist
    content = new Model({
      title: updateData.title || `Default ${type} Title`,
      content: updateData.content || `Default ${type} content`,
    });
  } else {
    // Update existing document
    if (updateData.title !== undefined) {
      content.title = updateData.title;
    }
    if (updateData.content !== undefined) {
      content.content = updateData.content;
    }
  }

  await content.save();
  return content;
};

export const seedContentPages = async (): Promise<{ created: string[], existing: string[] }> => {
  const results = { created: [] as string[], existing: [] as string[] };
  
  const contentTypes = [
    ContentPageType.PRIVACY_POLICY,
    ContentPageType.TERMS_CONDITIONS,
    ContentPageType.ABOUT_US,
  ];

  for (const type of contentTypes) {
    const Model = getModelByType(type);
    const existing = await Model.findOne();
    
    if (!existing) {
      await new Model({
        title: `${type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')} Title`,
        content: `This is the default content for ${type}. Please update this content through the admin panel.`,
      }).save();
      results.created.push(type);
    } else {
      results.existing.push(type);
    }
  }

  return results;
};