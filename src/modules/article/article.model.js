import mongoose from "mongoose";

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, " Article title is required"],
      trim: true,
      minLength: [200, "Title cannot exceed 200 characters"],
    },
    slug: {
      type: String,
      required: [true, "Article slug is required"],
      trim: true,
      unique: true,
      lowercase: true,
    },
    excerpt: {
      type: String,
      required: [true, "Article excerpt is required"],
      maxLength: [300, "Excerpt cannot be exceed 300 character"],
    },
    content: {
      type: String,
      required: [true, "Article content is required"],
    },

    author: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },

    category: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
      index: false,
    },
    publishedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

// Indexes

articleSchema.index({
  status: 1,
  publishedAt: -1,
  _id: -1,
});

articleSchema.index({
  status: 1,
  publishedAt: -1,
  category: 1,
  _id: -1,
});

articleSchema.index({
  title: "text",
  excerpt: "text",
  content: "text",
});

const Article = mongoose.model("Article", articleSchema);

export default Article;
