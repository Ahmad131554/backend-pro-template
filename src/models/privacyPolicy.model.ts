import mongoose, { type HydratedDocument, type Model } from "mongoose";
import { IContentPage } from "../interfaces/content.interface";

export type PrivacyPolicyDocument = HydratedDocument<IContentPage>;

const { Schema } = mongoose;

const privacyPolicySchema = new Schema<IContentPage>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
  },
  { timestamps: true, strict: true }
);

// Prevent OverwriteModelError in dev/hot-reload environments
const PrivacyPolicy: Model<IContentPage> =
  mongoose.models.PrivacyPolicy ?? mongoose.model<IContentPage>("PrivacyPolicy", privacyPolicySchema);

export default PrivacyPolicy;