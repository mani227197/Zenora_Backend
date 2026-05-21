const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const {
  getObligations,
  createObligation,
  updateObligation,
  getObligationById,
  markPaid,
} = require('../controllers/obligation.controller');

router.get('/', auth, getObligations);
router.post('/', auth, createObligation);
router.put('/:obligationId', auth, updateObligation);
router.get('/:obligationId', auth, getObligationById);
router.post('/:obligationId/mark-paid', auth, markPaid);

module.exports = router;