import mongoose, { type HydratedDocument, type Model } from "mongoose";
import { IContentPage } from "../interfaces/content.interface";

export type AboutUsDocument = HydratedDocument<IContentPage>;

const { Schema } = mongoose;

const aboutUsSchema = new Schema<IContentPage>(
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
const AboutUs: Model<IContentPage> =
  mongoose.models.AboutUs ?? mongoose.model<IContentPage>("AboutUs", aboutUsSchema);

export default AboutUs;