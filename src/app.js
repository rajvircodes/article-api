import express from "express";
import articleRoutes from "./modules/article/article.routes.js";
const app = express();
// global middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Article API is running...",
  });
});

app.use("/api/v1/articles", articleRoutes);

export default app;
