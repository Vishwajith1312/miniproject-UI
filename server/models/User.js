import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  dailyCalorieGoal: {
    type: Number,
    default: 2000
  },
  proteinGoal: {
    type: Number,
    default: 150
  },
  carbsGoal: {
    type: Number,
    default: 200
  },
  fatGoal: {
    type: Number,
    default: 70
  }
});

export default mongoose.model('User', userSchema);
