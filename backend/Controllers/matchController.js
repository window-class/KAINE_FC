import Match from '../models/Match.js';

// Create match
export const createMatch = async (req, res) => {
  try {
    const { Date, Play_Ground, Ref_id, Ad_id } = req.body;
    
    const match = new Match({
      Date,
      Play_Ground,
      Ref_id,
      Ad_id,
      user_id: req.user.id
    });

    await match.save();
    await match.populate(['Ref_id', 'Ad_id']);

    res.status(201).json({ success: true, match });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Get all matches
export const getMatches = async (req, res) => {
  try {
    const matches = await Match.find({ user_id: req.user.id })
      .populate(['Ref_id', 'Ad_id']);

    res.status(200).json({ success: true, matches });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Get match by ID
export const getMatchById = async (req, res) => {
  try {
    const match = await Match.findById(req.params.id)
      .populate(['Ref_id', 'Ad_id']);

    if (!match) {
      return res.status(404).json({ message: 'Match not found' });
    }

    res.status(200).json({ success: true, match });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Update match
export const updateMatch = async (req, res) => {
  try {
    let match = await Match.findById(req.params.id);
    if (!match) {
      return res.status(404).json({ message: 'Match not found' });
    }

    match = await Match.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate(['Ref_id', 'Ad_id']);

    res.status(200).json({ success: true, match });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Delete match
export const deleteMatch = async (req, res) => {
  try {
    const match = await Match.findByIdAndDelete(req.params.id);
    if (!match) {
      return res.status(404).json({ message: 'Match not found' });
    }

    res.status(200).json({ success: true, message: 'Match deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Generate monthly report
export const getMonthlyReport = async (req, res) => {
  try {
    const { month, year } = req.query;
    
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    const matches = await Match.find({
      user_id: req.user.id,
      Date: { $gte: startDate, $lte: endDate }
    }).populate(['Ref_id', 'Ad_id']);

    const report = {
      month,
      year,
      totalMatches: matches.length,
      matches,
      generatedAt: new Date()
    };

    res.status(200).json({ success: true, report });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};