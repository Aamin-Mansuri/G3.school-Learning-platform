import mongoose from "mongoose";

const moduleSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true, index: true },
    title: { type: String, required: true },
    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

moduleSchema.virtual("lessons", {
  ref: "Lesson",
  localField: "_id",
  foreignField: "module",
});
moduleSchema.set("toObject", { virtuals: true });
moduleSchema.set("toJSON", { virtuals: true });

export default mongoose.model("Module", moduleSchema);
