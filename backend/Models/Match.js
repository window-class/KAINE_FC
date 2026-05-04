import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema({
  Date: {
    type: Date,
    required: [true, 'Please provide match date']
  },
  Play_Ground: {
    type: String,
    required: [true, 'Please provide playground name']
  },
  Ref_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Referee',
    required: true
  },
  Ad_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Adversary',
    required: true
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true });

export default mongoose.model('Match', matchSchema);