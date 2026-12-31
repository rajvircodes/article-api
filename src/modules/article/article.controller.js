import { success } from "zod";
import { getArticles } from "./article.service";

export const getArticlesController = async (req, res, next) => {
  try {
    const articles = await getArticles(req.validateQuery);

    res.status(200).json({
      success: true,
      message: "Articles fetched successfully",
      data: {
        articles,
      },
    });
  } catch (error) {
    next(error);
  }
};
