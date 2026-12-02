import { Router } from 'express';
import Club from '../models/Club.js';
const router = Router();
router.get('/', async (_req, res) => {
  try { res.json(await Club.find().sort({ name: 1 })); }
  catch { res.status(500).json({ message: 'Could not load clubs' }); }
});
router.post('/', async (req, res) => {
  try { const club = await Club.create(req.body); res.status(201).json(club); }
  catch (e) { res.status(400).json({ message: e.message }); }
});
export default router;
