import express from 'express';
import Pooja from '../models/Pooja.js';

const router = express.Router();

// GET ALL POOJAS (Customer + Admin)
router.get('/', async (req, res) => {
  try {
    const poojas = await Pooja.find({ isActive: true }).sort({ createdAt: -1 });
    res.json(poojas);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch poojas' });
  }
});

export default router;
