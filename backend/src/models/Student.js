import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },

  averageGrade: {
    type: Number,
    min: 0,
    max: 100,
    default: null
  },
  address: {
    type: String,
    default: ''
  },
  department: {
    type: String,
    enum: [
      'Computer Science',
      'Electrical Engineering',
      'Mathematics',
      'Physics',
      'Unassigned'
    ],
    default: 'Unassigned'
  },
  updatedAt: {
    type: Date,
    default: null
  },
  migrated: {
    type: Boolean,
    default: false
  }
});

const Student = mongoose.model('Student', studentSchema);

export default Student;