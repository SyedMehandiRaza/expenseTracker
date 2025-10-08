import express from "express";
import { getBudgetsController, createBudgetController } from "../controller/budget.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js"; 

const router = express.Router();


router.get("/budget", authMiddleware, getBudgetsController);


router.post("/budget/add", authMiddleware, createBudgetController);

export default router;
