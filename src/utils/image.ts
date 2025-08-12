/* Image utilities */

/**
 * Resizes an image to the specified width and height.
 * @param image - The image to resize.
 * @param width - The target width.
 * @param height - The target height.
 * @returns - A promise that resolves with the resized image.
 */
export async function resizeImage(image: HTMLImageElement, width: number, height: number): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.drawImage(image, 0, 0, width, height);
  }
  return canvas;
}

/**
 * Converts an image to a base64 string.
 * @param image - The image to convert.
 * @returns - A promise that resolves with the base64 string.
 */
export async function imageToBase64(image: HTMLImageElement): Promise<string> {
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.drawImage(image, 0, 0);
  }
  return canvas.toDataURL('image/png');
}
