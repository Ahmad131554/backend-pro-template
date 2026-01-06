import mongoose, { type HydratedDocument, type Model } from "mongoose";
import { IContentPage } from "../interfaces/content.interface";

export type TermsConditionsDocument = HydratedDocument<IContentPage>;

const { Schema } = mongoose;

const termsConditionsSchema = new Schema<IContentPage>(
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
const TermsConditions: Model<IContentPage> =
  mongoose.models.TermsConditions ?? mongoose.model<IContentPage>("TermsConditions", termsConditionsSchema);

export default TermsConditions;