import express from "express";
import {  renderDashboard } from "../controller/dashboard.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/home", authMiddleware, renderDashboard);

export default router;
