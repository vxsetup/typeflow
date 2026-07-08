import { Router } from 'express';
import { z } from 'zod';
import { pool } from '../db/pool';

export const statsRouter = Router();

const TypingResultSchema = z.object({
  userId: z.number().optional(),
  wpm: z.number(),
  rawWpm: z.number(),
  accuracy: z.number(),
  consistency: z.number().optional(),
  errors: z.number(),
  correctChars: z.number(),
  totalChars: z.number(),
  timeElapsed: z.number(),
  mode: z.string(),
  language: z.string(),
  category: z.string().optional(),
  keyboardLayout: z.string().optional(),
});

statsRouter.post('/', async (req, res) => {
  try {
    const data = TypingResultSchema.parse(req.body);

    const result = await pool.query(
      `INSERT INTO typing_results 
       (user_id, wpm, raw_wpm, accuracy, consistency, errors, correct_chars, total_chars, time_elapsed, mode, language, category, keyboard_layout)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
       RETURNING id`,
      [
        data.userId || null, data.wpm, data.rawWpm, data.accuracy,
        data.consistency || null, data.errors, data.correctChars,
        data.totalChars, data.timeElapsed, data.mode, data.language,
        data.category || null, data.keyboardLayout || null
      ]
    );

    res.status(201).json({ id: result.rows[0].id });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: 'Invalid data', details: error.errors });
    } else {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

statsRouter.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 20 } = req.query;

    const result = await pool.query(
      `SELECT * FROM typing_results 
       WHERE user_id = $1 
       ORDER BY created_at DESC 
       LIMIT $2`,
      [userId, limit]
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

statsRouter.get('/user/:userId/best', async (req, res) => {
  try {
    const { userId } = req.params;

    const result = await pool.query(
      `SELECT MAX(wpm) as best_wpm, AVG(accuracy) as avg_accuracy
       FROM typing_results 
       WHERE user_id = $1`,
      [userId]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});