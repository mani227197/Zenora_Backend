const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const {
  getLocations,
  createLocation,
} = require('../controllers/location.controller');

router.get('/', auth, getLocations);
router.post('/', auth, createLocation);

module.exports = router;