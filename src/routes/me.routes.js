const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const { getMe, updateSettings } = require('../controllers/me.controller');

router.get('/', auth, getMe);
router.patch('/settings', auth, updateSettings);

module.exports = router;