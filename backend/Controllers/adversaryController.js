import Adversary from '../models/Adversary.js';

// Create adversary
export const createAdversary = async (req, res) => {
  try {
    const { Name } = req.body;

    const adversary = new Adversary({ Name });
    await adversary.save();

    res.status(201).json({ success: true, adversary });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Get all adversaries
export const getAdversaries = async (req, res) => {
  try {
    const adversaries = await Adversary.find();
    res.status(200).json({ success: true, adversaries });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Get adversary by ID
export const getAdversaryById = async (req, res) => {
  try {
    const adversary = await Adversary.findById(req.params.id);

    if (!adversary) {
      return res.status(404).json({ message: 'Adversary not found' });
    }

    res.status(200).json({ success: true, adversary });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Update adversary
export const updateAdversary = async (req, res) => {
  try {
    let adversary = await Adversary.findById(req.params.id);
    if (!adversary) {
      return res.status(404).json({ message: 'Adversary not found' });
    }

    adversary = await Adversary.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({ success: true, adversary });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Delete adversary
export const deleteAdversary = async (req, res) => {
  try {
    const adversary = await Adversary.findByIdAndDelete(req.params.id);
    if (!adversary) {
      return res.status(404).json({ message: 'Adversary not found' });
    }

    res.status(200).json({ success: true, message: 'Adversary deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};