import mongoose from 'mongoose';

const refereeSchema = new mongoose.Schema({
  F_Name: {
    type: String,
    required: [true, 'Please provide first name']
  },
  L_Name: {
    type: String,
    required: [true, 'Please provide last name']
  },
  Age: {
    type: Number,
    required: [true, 'Please provide age'],
    min: 18
  },
  Sex: {
    type: String,
    enum: ['Male', 'Female'],
    required: true
  },
  Telephone: {
    type: String,
    required: [true, 'Please provide telephone number']
  }
}, { timestamps: true });

export default mongoose.model('Referee', refereeSchema);