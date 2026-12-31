import { getArticles } from "./article.service.js";

export const getArticlesController = async (req, res, next) => {
  try {
    const articles = await getArticles(req.validatedQuery);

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
