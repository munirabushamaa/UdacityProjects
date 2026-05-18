import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';
import { processImage } from '../services/imageProcessor';

const testParams = {
  filename: 'fjord.jpg',
  width: 200,
  height: 200,
};

const outputPath = path.resolve('images', 'thumbs', 'fjord_200x200.jpg');

describe('imageProcessor', () => {
  beforeAll(async () => {
    try {
      await fs.unlink(outputPath);
    } catch {
      // ignore if not present
    }
  });

  it('creates a resized image with requested dimensions', async () => {
    const resultPath = await processImage(testParams);

    await expectAsync(fs.access(resultPath)).toBeResolved();

    const metadata = await sharp(resultPath).metadata();
    expect(metadata.width).toBe(testParams.width);
    expect(metadata.height).toBe(testParams.height);
  });

  it('rejects when the source image does not exist', async () => {
    const invalidParams = {
      filename: 'missing.jpg',
      width: 100,
      height: 100,
    };

    await expectAsync(processImage(invalidParams)).toBeRejected();
  });
});
