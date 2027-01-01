import Article from "./article.model.js";

export const getArticles = async (query) => {
  query = query ?? {};

  // Base filter: only published articles
  const filter = {
    status: "published",
  };

  // Add text search when q is provided
  if (query.q) {
    filter.$text = {
      $search: query.q
    };
  }

  if (query.category) {
    filter.category = query.category;
  }

  if (query.tag) {
    filter.tags = query.tag;
  }

  if (query.cursor) {
    filter._id = { $lt: query.cursor };
  }

  const articles = await Article.find(filter)
    .select("title slug excerpt category tags publishedAt author")
    .sort({
      publishedAt: -1,
      _id: -1,
    })
    .limit(query.limit ?? 10)
    .lean();

  return articles;
};
