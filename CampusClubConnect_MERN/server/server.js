import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import clubsRouter from './routes/clubs.js';
import eventsRouter from './routes/events.js';
import collaborationsRouter from './routes/collaborations.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'CampusClubConnect API' }));
app.use('/api/clubs', clubsRouter);
app.use('/api/events', eventsRouter);
app.use('/api/collaborations', collaborationsRouter);

const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campusclubconnect')
  .then(() => {
    console.log('MongoDB connected');
    app.listen(port, () => console.log(`Server running on port ${port}`));
  })
  .catch(err => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
