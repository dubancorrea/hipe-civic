import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['student', 'staff', 'external'], 
    default: 'student' 
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  organization: { type: String },
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);