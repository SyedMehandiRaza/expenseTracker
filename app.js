import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDB } from "./src/config/db.js";
import authRoute from "./src/route/auth.route.js";
import transactionRoute from "./src/route/transaction.route.js";
import dashboardRoutes from "./src/route/dashboard.route.js";
import budgetRoutes from "./src/route/budget.route.js";

dotenv.config();
connectDB();


const app = express();
const PORT = process.env.PORT || 3000;
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(authRoute);
app.use(transactionRoute);
app.use(dashboardRoutes);
app.use(budgetRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
