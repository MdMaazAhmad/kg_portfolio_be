import pool from '../db.js';
import path from 'path';
import fs from 'fs';

// Add or update video for a category
export const upsertCinematographyVideo = async (req, res) => {
  try {
    const { category } = req.body;
    const video = req.file ? req.file.filename : null;
    if (!video || !category) return res.status(400).json({ message: 'Category and video are required.' });

    // Check if category already exists
    const [rows] = await pool.query('SELECT * FROM cinematography_videos WHERE category = ?', [category]);
    if (rows.length > 0) {
      // Delete old video file
      const oldPath = path.join(process.cwd(), 'public/uploads', rows[0].video_url);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      // Update
      await pool.query('UPDATE cinematography_videos SET video_url = ? WHERE category = ?', [video, category]);
      return res.json({ message: 'Video updated successfully' });
    } else {
      // Insert
      await pool.query('INSERT INTO cinematography_videos (category, video_url) VALUES (?, ?)', [category, video]);
      return res.status(201).json({ message: 'Video added successfully' });
    }
  } catch (err) {
    res.status(500).json({ message: 'DB Error', error: err.message });
  }
};

// Get all videos (for frontend)
export const getAllCinematographyVideos = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM cinematography_videos');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'DB Error', error: err.message });
  }
}; 