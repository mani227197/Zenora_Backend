const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const { getTodayDashboard } = require('../controllers/dashboard.controller');

router.get('/today', auth, getTodayDashboard);

module.exports = router;