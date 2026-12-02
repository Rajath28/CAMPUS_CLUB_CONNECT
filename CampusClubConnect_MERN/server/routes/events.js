import { Router } from 'express';
import Event from '../models/Event.js';
const router = Router();
router.get('/', async (_req, res) => {
  try { res.json(await Event.find().sort({ date: 1 })); }
  catch { res.status(500).json({ message: 'Could not load events' }); }
});
router.post('/', async (req, res) => {
  try { const event = await Event.create(req.body); res.status(201).json(event); }
  catch (e) { res.status(400).json({ message: e.message }); }
});
export default router;
