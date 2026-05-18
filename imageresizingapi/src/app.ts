import express from 'express';
import imagesRouter from './routes/api/images';

const app = express();

app.get('/', (_req, res) => {
  res.json({ message: 'image API is up.' });
});

app.use('/api/images', imagesRouter);

export default app;
