const express = require('express');
const passport = require('passport');
const DematAccount = require('../models/DematAccount');

const router = express.Router();

// @route   POST api/demat/add
// @desc    Add demat account
// @access  Private
router.post('/add', passport.authenticate('jwt', { session: false }), async (req, res) => {
  try {
    const { broker, accountId, apiKey, apiSecret } = req.body;

    const dematAccount = new DematAccount({
      userId: req.user.id,
      broker,
      accountId,
      apiKey,
      apiSecret
    });

    const savedAccount = await dematAccount.save();
    res.json({ success: true, account: savedAccount });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Error adding account' });
  }
});

// @route   GET api/demat/accounts
// @desc    Get all demat accounts for user
// @access  Private
router.get('/accounts', passport.authenticate('jwt', { session: false }), async (req, res) => {
  try {
    const accounts = await DematAccount.find({ userId: req.user.id });
    res.json(accounts);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Error fetching accounts' });
  }
});

// @route   DELETE api/demat/:id
// @desc    Remove demat account
// @access  Private
router.delete('/:id', passport.authenticate('jwt', { session: false }), async (req, res) => {
  try {
    const account = await DematAccount.findById(req.params.id);
    
    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }

    if (account.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await DematAccount.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Account removed' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Error deleting account' });
  }
});

module.exports = router;
