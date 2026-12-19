import express from "express";
import article from "./article.mjs";
import { NotFoundError } from "../../utils/error.mjs";

const router = express.Router();

router.use("/article", article);

router.use((req, res, next) => {
  throw new NotFoundError();
});

export default router;
