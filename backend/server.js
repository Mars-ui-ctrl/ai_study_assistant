import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.route.js';
import cookieParser from 'cookie-parser';
import subjectRoutes from './routes/subject.route.js';

dotenv.config();


const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/subjects', subjectRoutes);

const startServer = async () => {
   try {
      await connectDB();
      app.listen(PORT, () => {
         console.log(`server is running on http://localhost ${PORT}`);
      })
   } catch (error) {
      console.log(`server failed to start`);
   }
}
startServer();