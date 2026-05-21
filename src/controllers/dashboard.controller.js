const Habit = require('../models/Habit');
const Obligation = require('../models/Obligation');

exports.getTodayDashboard = async (req, res) => {
  try {
    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));
    const endOfDay = new Date(today.setHours(23, 59, 59, 999));

    const [habits, dueObligations] = await Promise.all([
      Habit.find({ userId: req.user.userId, isActive: true }).sort({ createdAt: -1 }),
      Obligation.find({
        userId: req.user.userId,
        isPaid: false,
        dueDate: { $gte: startOfDay, $lte: endOfDay },
      }).sort({ dueDate: 1 }),
    ]);

    res.json({
      date: new Date(),
      habits,
      dueObligations,
      summary: {
        totalHabits: habits.length,
        completedHabits: habits.filter(h => h.todayStatus === 'done').length,
        pendingObligations: dueObligations.length,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};