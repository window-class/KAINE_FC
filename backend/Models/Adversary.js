import mongoose from 'mongoose';

const adversarySchema = new mongoose.Schema({
  Name: {
    type: String,
    required: [true, 'Please provide adversary name'],
    unique: true,
    trim: true
  }
}, { timestamps: true });

export default mongoose.model('Adversary', adversarySchema);