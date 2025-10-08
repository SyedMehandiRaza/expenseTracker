// import mongoose from "mongoose";

// const transactionSchema = new mongoose.Schema({
//   type: {
//     type: String,
//     enum: ["income", "expense"],
//     required: true
//   },
//   amount: {
//     type: Number,
//     required: true
//   },
//   category: {
//     type: String,
//     enum: ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Other"], // Predefined expense categories
//   },
//   date: {
//     type: Date,
//     default: Date.now
//   },
//   user: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true
//   }
// });


// const Transaction = mongoose.model( 'Transaction' ,transactionSchema)

// export default Transaction;






import mongoose from "mongoose";
import Budget from "./budget.model.js"; // import Budget model

const transactionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["income", "expense"],
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    enum: ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Other"],
  },
  date: {
    type: Date,
    default: Date.now
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
});

transactionSchema.post("save", async function(doc) {
  if (doc.type === "expense") {
    try {
      const budget = await Budget.findOne({ 
        user: doc.user, 
        category: doc.category 
      });

      if (budget) {
        budget.spent += doc.amount;
        await budget.save();
      }
    } catch (err) {
      console.error("Error updating budget spent:", err);
    }
  }
});

const Transaction = mongoose.model("Transaction", transactionSchema);

export default Transaction;
