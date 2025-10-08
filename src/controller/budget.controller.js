import Budget from "../model/budget.model.js";

export const getBudgetsController = async (req, res) => {
  try {
    const userId = req.user._id;

    const budgets = await Budget.find({ user: userId }).sort({ createdAt: -1 });

    res.render("budget", {
      user: req.user,
      progress: budgets,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

export const createBudgetController = async (req, res) => {
  try {
    const { name, category, amount, timeFrame } = req.body;

    const budget = new Budget({
      name,
      category,
      amount,
      timeFrame,
      user: req.user._id,
    });

    await budget.save();
    res.redirect("/budget");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};
