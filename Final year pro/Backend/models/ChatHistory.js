import mongoose from "mongoose";

const chatHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    message: { type: String, required: true },
    reply: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("ChatHistory", chatHistorySchema);
