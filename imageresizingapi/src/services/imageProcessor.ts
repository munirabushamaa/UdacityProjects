import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';

export interface ResizeParams {
  filename: string;
  width: number;
  height: number;
}

export const processImage = async (params: ResizeParams): Promise<string> => {
  const inputPath = path.resolve('images', params.filename);
  const baseName = path.parse(params.filename).name;
  const outputFile = `${baseName}_${params.width}x${params.height}.jpg`;
  const outputPath = path.resolve('images', 'thumbs', outputFile);

  try {
    await fs.access(outputPath);
    return outputPath;
  } catch {
    // not cached yet
  }

  await fs.mkdir(path.resolve('images', 'thumbs'), { recursive: true });
  await sharp(inputPath).resize(params.width, params.height).toFile(outputPath);

  return outputPath;
};
