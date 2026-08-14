import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },

    description: {
      type: String,
      required: true,
    },

    thumbnail: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Web Development",
        "Programming Languages",
        "Computer Science",
        "Databases",
        "Tools",
      ],
    },

    language: {
      type: String,
      required: true,
      index: true,
    },

    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },

    duration: {
      type: String,
      default: "",
    },

    isPublished: {
      type: Boolean,
      default: true,
    },

    order: {
      type: Number,
      default: 0,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

// Text search
// IMPORTANT: our schema has its own "language" field (e.g. "HTML", "Java").
// MongoDB text indexes reserve a field literally named "language" on every
// document to pick text-search stemming rules (english/spanish/etc.) —
// even if "language" isn't one of the indexed text fields. That collides
// with our field and throws "language override unsupported: HTML" on
// insert. Pointing language_override at a field name we never use disables
// that behavior entirely, so MongoDB always uses the default (English)
// stemmer and leaves our "language" field alone.
courseSchema.index(
  {
    title: "text",
    description: "text",
  },
  {
    language_override: "textSearchLanguage",
  }
);

// Virtual: modules belonging to this course
courseSchema.virtual("modules", {
  ref: "Module",
  localField: "_id",
  foreignField: "course",
});

courseSchema.set("toObject", {
  virtuals: true,
});

courseSchema.set("toJSON", {
  virtuals: true,
});

export default mongoose.model("Course", courseSchema);