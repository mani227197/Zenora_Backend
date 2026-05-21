const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const {
  getHabits,
  createHabit,
  updateHabit,
  updateHabitStatus,
} = require('../controllers/habit.controller');

router.get('/', auth, getHabits);
router.post('/', auth, createHabit);
router.put('/:habitId', auth, updateHabit);
router.patch('/:habitId/status', auth, updateHabitStatus);

module.exports = router;