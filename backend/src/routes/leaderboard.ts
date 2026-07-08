import { Router } from 'express';
import { pool } from '../db/pool';

export const leaderboardRouter = Router();

leaderboardRouter.get('/', async (req, res) => {
  try {
    const { mode = 'words', language = 'en', limit = 10 } = req.query;

    const result = await pool.query(
      `SELECT u.username, tr.wpm, tr.accuracy, tr.created_at
       FROM typing_results tr
       JOIN users u ON tr.user_id = u.id
       WHERE tr.mode = $1 AND tr.language = $2
       ORDER BY tr.wpm DESC
       LIMIT $3`,
      [mode, language, limit]
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

leaderboardRouter.get('/global', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT u.username, MAX(tr.wpm) as best_wpm, AVG(tr.accuracy) as avg_accuracy,
              COUNT(tr.id) as total_tests
       FROM typing_results tr
       JOIN users u ON tr.user_id = u.id
       GROUP BY u.username
       ORDER BY best_wpm DESC
       LIMIT 50`
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});