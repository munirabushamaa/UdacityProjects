import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { processImage } from '../../services/imageProcessor';

const router = express.Router();

router.get('/', async (req, res) => {
  const filename = typeof req.query.filename === 'string' ? req.query.filename.trim() : '';
  const width = Number(req.query.width);
  const height = Number(req.query.height);

  if (!filename) {
    return res.status(400).json({ error: 'Missing "filename" in the query.' });
  }

  if (!Number.isFinite(width) || width <= 0 || !Number.isFinite(height) || height <= 0) {
    return res
      .status(400)
      .json({ error: '"width" and "height" must be positive numbers.' });
  }

  if (path.extname(filename).toLowerCase() !== '.jpg') {
    return res.status(400).json({ error: 'Only .jpg files for now.' });
  }

  const inputPath = path.resolve('images', filename);

  try {
    await fs.access(inputPath);
  } catch {
    return res.status(404).json({ error: 'Image not found' });
  }

  try {
    const outputPath = await processImage({ filename, width, height });
    return res.sendFile(outputPath);
  } catch {
    return res.status(500).json({ error: 'Something went wrong resizing the image.' });
  }
});

export default router;
