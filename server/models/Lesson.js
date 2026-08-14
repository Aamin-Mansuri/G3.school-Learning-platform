import mongoose from "mongoose";

const codeExampleSchema = new mongoose.Schema(
  {
    language: { type: String, default: "javascript" },
    code: { type: String, required: true },
    output: { type: String, default: "" },
  },
  { _id: false }
);

const lessonSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true, index: true },
    module: { type: mongoose.Schema.Types.ObjectId, ref: "Module", required: true, index: true },
    title: { type: String, required: true },
    slug: { type: String, required: true, lowercase: true },
    content: { type: String, required: true }, // markdown/HTML body
    codeExamples: [codeExampleSchema],
    images: [{ type: String }],
    practiceQuestions: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

lessonSchema.index({ course: 1, slug: 1 }, { unique: true });

export default mongoose.model("Lesson", lessonSchema);
