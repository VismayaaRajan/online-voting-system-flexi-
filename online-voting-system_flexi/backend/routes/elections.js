// backend/routes/elections.js
const express = require('express');
const router = express.Router();

const { protect, admin } = require('../middleware/auth');
const { createElection, getElections, getElection, vote } = require('../controllers/electionController');

router.get('/', getElections);
router.get('/:id', getElection);
router.post('/', protect, admin, createElection);    // admin creates
router.post('/:id/vote', protect, vote);             // user votes

module.exports = router;
