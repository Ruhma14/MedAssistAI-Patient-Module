import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
const PORT = Number(process.env.PORT || 5000);
try {
  await connectDB();
  app.listen(PORT, '0.0.0.0', () => console.log(`MedAssist API running on port ${PORT}`));
} catch (error) {
  console.error('Backend startup failed:', error.message);
  process.exit(1);
}