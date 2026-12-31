import Article from "./article.model.js";

export const getArticles = async (query) => {
  const articles = await Article.find({
    status: "published",
  })
    .select("title slug excerpt category tags publishedAt author")
    .sort({
      publishedAt: -1,
      _id: -1,
    })
    .limit(query.limit)
    .lean();

  return articles;
};
