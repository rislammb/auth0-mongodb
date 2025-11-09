import mongoose, { Schema, Document } from "mongoose";
import Listing from "./Listing";

export interface IReview extends Document {
  listingId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  rating: number;
  comment: string;
}

const reviewSchema = new Schema<IReview>({
  listingId: { type: Schema.Types.ObjectId, ref: "Listing", required: true },
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  rating: { type: Number, required: true },
  comment: { type: String, required: true },
});

reviewSchema.post("save", async (doc) => {
  await Listing.updateOne(
    { _id: doc.listingId },
    { $push: { reviews: doc._id } }
  );
});

export default mongoose.models.Review ||
  mongoose.model<IReview>("Review", reviewSchema);
