import mongoose from "mongoose";

const memberSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    books: { type: [mongoose.Schema.Types.ObjectId], ref: "book" },
  },
  { Timestamp: true },
);

const memberModel =
  mongoose.models.member || mongoose.model("member", memberSchema);

export default memberModel;
