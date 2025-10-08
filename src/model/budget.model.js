import mongoose from "mongoose";

const budgetSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: {
    type: String,
    enum: ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Other"],
    required: true
  },
  amount: { type: Number, required: true },
  spent: { type: Number, default: 0 },
  timeFrame: { type: String, enum: ["Monthly", "Yearly"], required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });

const Budget = mongoose.model("Budget", budgetSchema);

export default Budget;
