import Student from '../models/Student.js';
import { sendMigrationReport } from '../services/email.service.js';

const DEPARTMENTS = [
  'Computer Science',
  'Electrical Engineering',
  'Mathematics',
  'Physics'
];

const runMigrationLogic = async ({ dryRun = false } = {}) => {
  const startTime = Date.now();
  const errors = [];

  let updated = 0;
  let skipped = 0;
  let failed = 0;

  const total = await Student.countDocuments();
  const alreadyMigrated = await Student.countDocuments({ migrated: true });
  const toMigrate = total - alreadyMigrated;

  skipped = alreadyMigrated;

  console.log(`[Migration] Total: ${total}, Pending: ${toMigrate}, DryRun: ${dryRun}`);

  if (toMigrate === 0) {
    return {
      total,
      updated: 0,
      skipped,
      failed: 0,
      duration: '0s',
      errors: [],
      message: 'Nothing to migrate'
    };
  }

  if (dryRun) {
    return {
      total,
      updated: 0,
      skipped,
      failed: 0,
      duration: '0s',
      errors: [],
      message: `Dry run: ${toMigrate} documents would be updated`
    };
  }

  const studentsToUpdate = await Student.find({ migrated: { $ne: true } });

  for (const student of studentsToUpdate) {
    try {
      const randomDepartment =
        DEPARTMENTS[Math.floor(Math.random() * DEPARTMENTS.length)];

      await Student.updateOne(
        { _id: student._id },
        {
          $set: {
            averageGrade: null,
            address: '',
            department: randomDepartment,
            updatedAt: new Date(),
            migrated: true
          }
        }
      );

      updated++;
    } catch (error) {
      failed++;
      errors.push({
        id: student._id.toString(),
        message: error.message
      });
    }
  }

  const duration = `${((Date.now() - startTime) / 1000).toFixed(2)}s`;

  const report = {
    total,
    updated,
    skipped,
    failed,
    duration,
    errors
  };

  console.log('[Migration] Update loop finished');
  console.log('[Migration] Report before email:', report);

  await sendMigrationReport(report);

  console.log('[Migration] Email sending finished');

  return report;
};

export { runMigrationLogic };
