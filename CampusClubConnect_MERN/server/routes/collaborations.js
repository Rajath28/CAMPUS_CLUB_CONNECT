import { Router } from 'express';
import Collaboration from '../models/Collaboration.js';
const router = Router();
router.get('/', async (_req, res) => {
  try { res.json(await Collaboration.find().sort({ createdAt: -1 })); }
  catch { res.status(500).json({ message: 'Could not load requests' }); }
});
router.post('/', async (req, res) => {
  try { const item = await Collaboration.create(req.body); res.status(201).json(item); }
  catch (e) { res.status(400).json({ message: e.message }); }
});
export default router;
