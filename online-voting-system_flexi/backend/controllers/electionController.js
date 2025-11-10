const Election = require('../models/Election');
const User = require('../models/User');

exports.createElection = async (req, res) => {
  try {
    const { title, description, candidates, startDate, endDate } = req.body;
    const candObjs = (candidates || []).map(name => ({ name }));
    const election = await Election.create({ title, description, candidates: candObjs, startDate, endDate, isActive: true });
    res.status(201).json(election);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getElections = async (req, res) => {
  try {
    const list = await Election.find();
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getElection = async (req, res) => {
  try {
    const election = await Election.findById(req.params.id);
    if (!election) return res.status(404).json({ message: 'Election not found' });
    res.json(election);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.vote = async (req, res) => {
  try {
    const electionId = req.params.id;
    const candidateId = req.body.candidateId;
    const election = await Election.findById(electionId);
    if (!election) return res.status(404).json({ message: 'Election not found' });

    const user = await User.findById(req.user._id);
    if (user.votedElections.map(String).includes(String(electionId))) {
      return res.status(400).json({ message: 'Already voted in this election' });
    }

    const candidate = election.candidates.id(candidateId);
    if (!candidate) return res.status(404).json({ message: 'Candidate not found' });

    candidate.votes += 1;
    await election.save();

    user.votedElections.push(electionId);
    await user.save();

    res.json({ message: 'Vote recorded', election });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
