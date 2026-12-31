import { Router } from "express";

import validate from "../../middlewares/validate.middleware.js";

import { getArticlesSchema } from "./article.validation.js";

import { getArticlesController } from "./article.controller.js";

const router = Router();

router.get("/", validate(getArticlesSchema), getArticlesController);

export default router;
