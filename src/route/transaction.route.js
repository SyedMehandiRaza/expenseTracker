import express from "express";
import { renderTransactionForm, addTransaction, getTransactions, downloadCSV } from "../controller/transaction.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();


router.get("/addTransaction", authMiddleware, renderTransactionForm);
router.post("/addTransaction", authMiddleware, addTransaction);

router.get("/transactions", authMiddleware, getTransactions);
router.get("/transactions/download/csv",authMiddleware , downloadCSV);


export default router;
