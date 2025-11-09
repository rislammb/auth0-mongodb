import mongoose, { Schema, Document } from "mongoose";

export interface IHost extends Document {
  userId: mongoose.Types.ObjectId;
  listings: mongoose.Types.ObjectId[];
  rating: number;
}

const hostSchema = new Schema<IHost>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    listings: [{ type: Schema.Types.ObjectId, ref: "Listing" }],
    rating: { type: Number, default: 0, max: 5 },
  },
  { timestamps: true }
);

export default mongoose.models.Host ||
  mongoose.model<IHost>("Host", hostSchema);
