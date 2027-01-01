import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../src/config/db.js";

import Article from "../src/modules/article/article.model.js";
const authorId = new mongoose.Types.ObjectId();

const articles = [
  {
    title: "Understanding Node.js",
    slug: "understanding-node.js",
    excerpt: "Learn the fundamentals of node.js",
    content: "Node.js is a JavaScript runtime built on Chrome's V8 engine",
    author: authorId,
    category: "technology",
    tags: ["nodejs", "javascript", "backend"],
    status: "published",
    publishedAt: new Date("2027-01-08T10:57:00Z"),
  },
  {
    title: "Getting Started with Express",
    slug: "getting-started-express",
    excerpt: "Learn how to build APIs using Express.",
    content: "Express is a minimal web framework for Node.js.",
    author: authorId,
    category: "technology",
    tags: ["express", "nodejs", "backend"],
    status: "published",
    publishedAt: new Date("2026-12-21T10:00:00Z"),
  },
  {
    title: "Introduction to MongoDB",
    slug: "introduction-mongodb",
    excerpt: "Understand NoSQL databases and MongoDB.",
    content: "MongoDB is a document-oriented NoSQL database.",
    author: authorId,
    category: "database",
    tags: ["mongodb", "database"],
    status: "published",
    publishedAt: new Date("2026-12-22T10:00:00Z"),
  },
  {
    title: "JavaScript Fundamentals",
    slug: "javascript-fundamentals",
    excerpt: "Explore essential JavaScript concepts.",
    content: "JavaScript is a versatile programming language.",
    author: authorId,
    category: "programming",
    tags: ["javascript", "programming"],
    status: "published",
    publishedAt: new Date("2026-12-23T10:00:00Z"),
  },
  {
    title: "Building REST APIs",
    slug: "building-rest-apis",
    excerpt: "Learn REST API design principles.",
    content: "REST APIs allow applications to communicate over HTTP.",
    author: authorId,
    category: "technology",
    tags: ["rest-api", "backend"],
    status: "draft",
    publishedAt: null,
  },
];

const seedArticles = async () => {
  try {
    await connectDB();

    for (const article of articles) {
      await Article.updateOne(
        { slug: article.slug },
        { $set: article },
        { upsert: true },
      );
    }
    console.log("Article seeded successfully!");
  } catch (error) {
    console.log("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedArticles();
