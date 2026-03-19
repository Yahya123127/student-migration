import 'dotenv/config';
import mongoose from 'mongoose';
import Student from '../models/Student.js';

const firstNames = [
  'Avi',
  'Lior',
  'Yael',
  'Noa',
  'Daniel',
  'Shira',
  'Omer',
  'Michal',
  'Ron',
  'Tamar',
  'Adam',
  'Hila'
];

const lastNames = [
  'Cohen',
  'Levi',
  'Mizrahi',
  'Peretz',
  'Biton',
  'Abutbul'
];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Student.deleteMany({});
    console.log('⚠️ Existing students deleted');

    const students = [];

    for (let i = 1; i <= 50; i++) {
      students.push({
        firstName: getRandom(firstNames),
        lastName: getRandom(lastNames),
        email: `student${i}@university.ac.il`,
        createdAt: new Date(Date.now() - i * 86400000)
        // intentionally no new migration fields
      });
    }

    await Student.insertMany(students);
    console.log('✅ 50 students created without the new fields');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
}

seed();