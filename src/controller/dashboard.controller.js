import Transaction from "../model/transaction.model.js";
import Budget from "../model/budget.model.js";

export const renderDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    const transactions = await Transaction.find({ user: userId });

    const expenseTransactions = transactions.filter(t => t.type === 'expense');

    

    const budgets = await Budget.find({ user: userId });

    const lineLabels = budgets.map(b => b.name);
    const lineBudgetData = budgets.map(b => b.amount);
    const lineSpentData = budgets.map(b => b.spent);

    const pieLabels = [...new Set(expenseTransactions.map(t => t.category))];
    
    const pieData = pieLabels.map(label => {
      return expenseTransactions
        .filter(t => t.category === label)
        .reduce((sum, t) => sum + t.amount, 0);
    });

    
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = expenseTransactions
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpense;

    res.render('home', {
      user: req.user,
      totalIncome,
      totalExpense,
      balance,
      pieLabels: JSON.stringify(pieLabels),
      pieData: JSON.stringify(pieData),
      lineLabels: JSON.stringify(lineLabels),
      lineBudgetData: JSON.stringify(lineBudgetData),
      lineSpentData: JSON.stringify(lineSpentData),
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};
