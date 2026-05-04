import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';

const userSchema = new mongoose.Schema({
  u_Name: {
    type: String,
    required: [true, 'Please provide a username'],
    unique: true,
    trim: true,
    minlength: 3
  },
  u_Password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 6,
    select: false
  }
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function() {
  if (!this.isModified('u_Password')) return;

  const salt = await bcryptjs.genSalt(10);
  this.u_Password = await bcryptjs.hash(this.u_Password, salt);
});

// Method to compare passwords
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.u_Password);
};

export default mongoose.model('User', userSchema);
