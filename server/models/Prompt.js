import mongoose from "mongoose";

const promptSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    promptText: {
      type: String,
      required: true,
    },

    responseText: {
      type: String,
    },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const Prompt = mongoose.model("Prompt", promptSchema);
