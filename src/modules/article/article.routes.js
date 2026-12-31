import { Router } from "express";

import validate from "../../middlewares/validate.middleware.js";

import { getArticlesSchema } from "./article.validation.js";

const router = Router();

router.get("/", validate(getArticlesSchema), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Validation successful",
    filters: req.validatedQuery,
  });
});

export default router;
