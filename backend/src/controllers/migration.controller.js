import Student from '../models/Student.js';
import { runMigrationLogic } from '../migrations/addStudentDetails.js';

// GET /api/migrations/status
const getMigrationStatus = async (req, res) => {
  try {
    const total = await Student.countDocuments();
    const migrated = await Student.countDocuments({ migrated: true });
    const pending = total - migrated;

    res.json({
      success: true,
      data: {
        total,
        migrated,
        pending,
        isComplete: pending === 0
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// POST /api/migrations/run
const runMigration = async (req, res) => {
  try {
    const { dryRun = false } = req.body;

    console.log(`\n[${new Date().toISOString()}] Migration triggered via API`);
    console.log(`Dry Run: ${dryRun}`);

    const report = await runMigrationLogic({ dryRun });

    res.json({
      success: true,
      message: dryRun
        ? 'Dry run completed — no changes made'
        : 'Migration completed',
      report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// POST /api/migrations/rollback
const rollbackMigration = async (req, res) => {
  try {
    const result = await Student.updateMany(
      { migrated: true },
      {
        $unset: {
          averageGrade: '',
          address: '',
          department: '',
          updatedAt: '',
          migrated: ''
        }
      }
    );

    res.json({
      success: true,
      message: 'Rollback completed',
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export { getMigrationStatus, runMigration, rollbackMigration };
