import express from 'express';
import multer from 'multer';
import path from 'path';
import { upsertCinematographyVideo, getAllCinematographyVideos } from '../controllers/cinematographyController.js';

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(process.cwd(), 'public/uploads'));
  },
  filename: function (req, file, cb) {
    cb(null, 'cinematography-' + Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

router.post('/upload', upload.single('video'), upsertCinematographyVideo);
router.get('/', getAllCinematographyVideos);

export default router; 