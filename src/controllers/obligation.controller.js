const Obligation = require('../models/Obligation');

exports.getObligations = async (req, res) => {
  try {
    const obligations = await Obligation.find({ userId: req.user.userId }).sort({ dueDate: 1 });
    res.json(obligations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createObligation = async (req, res) => {
  try {
    const obligation = await Obligation.create({
      ...req.body,
      userId: req.user.userId,
    });

    res.status(201).json(obligation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateObligation = async (req, res) => {
  try {
    const { obligationId } = req.params;

    const obligation = await Obligation.findOneAndUpdate(
      { _id: obligationId, userId: req.user.userId },
      req.body,
      { new: true }
    );

    if (!obligation) {
      return res.status(404).json({ message: 'Obligation not found' });
    }

    res.json(obligation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getObligationById = async (req, res) => {
  try {
    const { obligationId } = req.params;

    const obligation = await Obligation.findOne({
      _id: obligationId,
      userId: req.user.userId,
    });

    if (!obligation) {
      return res.status(404).json({ message: 'Obligation not found' });
    }

    res.json(obligation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.markPaid = async (req, res) => {
  try {
    const { obligationId } = req.params;

    const obligation = await Obligation.findOneAndUpdate(
      { _id: obligationId, userId: req.user.userId },
      {
        isPaid: true,
        paidAt: new Date(),
      },
      { new: true }
    );

    if (!obligation) {
      return res.status(404).json({ message: 'Obligation not found' });
    }

    res.json({
      message: 'Obligation marked as paid',
      obligation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};