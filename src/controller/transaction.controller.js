import Transaction from "../model/transaction.model.js";
import { Parser } from "json2csv";

const expenseCategories = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Other"];

export const renderTransactionForm = (req, res) => {
  const user = req.user || null;
  res.render("addTransaction", { 
    user, 
    expenseCategories,
    message: null
  });
};

export const addTransaction = async (req, res) => {
  try {
    const { type, amount, category, date } = req.body;

    const transaction = new Transaction({
      type,
      amount,
      category: type === "expense" ? category : null,
      date: date || Date.now(),
      user: req.user._id
    });

    await transaction.save();

    return res.render("addTransaction", { 
      user: req.user, 
      expenseCategories, 
      message: "Transaction added successfully!" 
    });
  } catch (error) {
    console.log(error.message);
    return res.render("addTransaction", { 
      user: req.user, 
      expenseCategories, 
      message: "Something went wrong" 
    });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const userId = req.user._id; 
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const skip = (page - 1) * limit;

    const total = await Transaction.countDocuments({ user: userId });
    const transactions = await Transaction.find({ user: userId })
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const totalPages = Math.ceil(total / limit);

    res.render("transactions", {
      user: req.user,
      transactions,
      currentPage: page,
      totalPages
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
};

export const downloadCSV = async (req, res) => {
  const transactions = await Transaction.find({ user: req.user._id }).sort({ date: -1 });

  const fields = ["category", "amount", "date"];
  const opts = { fields };
  const parser = new Parser(opts);
  const csv = parser.parse(transactions);

  res.header("Content-Type", "text/csv");
  res.attachment("transactions.csv");
  return res.send(csv);
};