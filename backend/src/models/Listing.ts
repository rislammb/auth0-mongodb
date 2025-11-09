import mongoose, { Schema, Document } from "mongoose";
import Host from "./Host";
import Review from "./Review";

export interface IListing extends Document {
  title: string;
  description?: string;
  hostId: mongoose.Types.ObjectId;
  rating: number;
  reviews: mongoose.Types.ObjectId[];
}

const listingSchema = new Schema<IListing>(
  {
    title: { type: String, required: true },
    description: { type: String },
    hostId: { type: Schema.Types.ObjectId, ref: "Host", required: true },
    rating: { type: Number, default: 0, max: 5 },
    reviews: [{ type: Schema.Types.ObjectId, ref: "Review" }],
  },
  { timestamps: true }
);

// Cascade: when findOneAndDelete called
listingSchema.pre("findOneAndDelete", async function (next) {
  const query = this.getFilter ? this.getFilter() : {};
  const listing = await this.model.findOne(query);
  if (!listing) return next();

  // Remove from Host listings array
  await Host.updateOne(
    { _id: listing.hostId },
    { $pull: { listings: listing._id } }
  );

  // Remove related reviews
  await Review.deleteMany({ listingId: listing._id });

  next();
});

export default mongoose.models.Listing ||
  mongoose.model<IListing>("Listing", listingSchema);
