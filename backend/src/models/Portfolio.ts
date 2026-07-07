 import mongoose, { Document, Schema } from "mongoose";

export interface IPortfolio extends Document {
  title: string;
  category: string;
  image: string;
  publicId: string;
  description: string;
  isActive: boolean;
}

const portfolioSchema = new Schema<IPortfolio>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
    },

    publicId: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IPortfolio>(
  "Portfolio",
  portfolioSchema
);