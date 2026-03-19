import 'dotenv/config';
import express from 'express';
import connectDB from './src/config/db.js';
import migrationRoutes from './src/routes/migration.routes.js';
import cors from "cors";
import authRoutes from './src/routes/auth.routes.js';
import studentRoutes from './src/routes/student.routes.js';


const app = express();
app.use(cors());

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/migrations', migrationRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Server is working'
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

app.use((err, req, res, next) => {
  console.error('Server Error:', err.message);

  res.status(500).json({
    success: false,
    error: err.message
  });
});

export default app;
