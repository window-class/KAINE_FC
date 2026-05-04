import Referee from '../models/Referee.js';

// Create referee
export const createReferee = async (req, res) => {
  try {
    const { F_Name, L_Name, Age, Sex, Telephone } = req.body;

    const referee = new Referee({
      F_Name,
      L_Name,
      Age,
      Sex,
      Telephone
    });

    await referee.save();
    res.status(201).json({ success: true, referee });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Get all referees
export const getReferees = async (req, res) => {
  try {
    const referees = await Referee.find();
    res.status(200).json({ success: true, referees });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Get referee by ID
export const getRefereeById = async (req, res) => {
  try {
    const referee = await Referee.findById(req.params.id);

    if (!referee) {
      return res.status(404).json({ message: 'Referee not found' });
    }

    res.status(200).json({ success: true, referee });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Update referee
export const updateReferee = async (req, res) => {
  try {
    let referee = await Referee.findById(req.params.id);
    if (!referee) {
      return res.status(404).json({ message: 'Referee not found' });
    }

    referee = await Referee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({ success: true, referee });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Delete referee
export const deleteReferee = async (req, res) => {
  try {
    const referee = await Referee.findByIdAndDelete(req.params.id);
    if (!referee) {
      return res.status(404).json({ message: 'Referee not found' });
    }

    res.status(200).json({ success: true, message: 'Referee deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};