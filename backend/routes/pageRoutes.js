import { Router } from "express";
export const pageRouter = Router();
import { isAuthenticated } from "../middleware/isAuthenticated.js";
import path from "path";

pageRouter.get("/", isAuthenticated, (_req, res) => {
    res.sendFile(path.join(process.cwd(), "pages/public/index.html"));
});