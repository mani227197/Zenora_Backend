const Habit = require('../models/Habit');

exports.getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json(habits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createHabit = async (req, res) => {
  try {
    const habit = await Habit.create({
      ...req.body,
      userId: req.user.userId,
    });

    res.status(201).json(habit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateHabit = async (req, res) => {
  try {
    const { habitId } = req.params;

    const habit = await Habit.findOneAndUpdate(
      { _id: habitId, userId: req.user.userId },
      req.body,
      { new: true }
    );

    if (!habit) {
      return res.status(404).json({ message: 'Habit not found' });
    }

    res.json(habit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateHabitStatus = async (req, res) => {
  try {
    const { habitId } = req.params;
    const { todayStatus } = req.body;

    const habit = await Habit.findOneAndUpdate(
      { _id: habitId, userId: req.user.userId },
      { todayStatus },
      { new: true }
    );

    if (!habit) {
      return res.status(404).json({ message: 'Habit not found' });
    }

    res.json(habit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};