export interface Point {
  x: number;
  y: number;
}

export interface Stroke {
  points: Point[];
}

export const BRUSH_WIDTH = 12;

/**
 * Map pointer event coordinates into canvas CSS-pixel space.
 */
export function getCanvasPoint(
  canvas: HTMLCanvasElement,
  clientX: number,
  clientY: number
): Point {
  const rect = canvas.getBoundingClientRect();
  return {
    x: clientX - rect.left,
    y: clientY - rect.top,
  };
}

/**
 * Size the canvas for devicePixelRatio while keeping CSS dimensions.
 */
export function resizeCanvas(
  canvas: HTMLCanvasElement,
  width: number,
  height: number
): void {
  const dpr = Math.max(window.devicePixelRatio || 1, 1);
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = BRUSH_WIDTH;
}

export function clearCanvas(
  canvas: HTMLCanvasElement,
  background: string
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width, height } = canvas.getBoundingClientRect();
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);
}

export function drawStroke(
  ctx: CanvasRenderingContext2D,
  stroke: Stroke,
  color: string,
  lineWidth = BRUSH_WIDTH
): void {
  if (stroke.points.length === 0) return;

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (stroke.points.length === 1) {
    const point = stroke.points[0];
    ctx.beginPath();
    ctx.arc(point.x, point.y, lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  ctx.beginPath();
  ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
  for (let i = 1; i < stroke.points.length; i += 1) {
    ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
  }
  ctx.stroke();
}

export function redrawAll(
  canvas: HTMLCanvasElement,
  strokes: Stroke[],
  color: string,
  background: string
): void {
  clearCanvas(canvas, background);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  for (const stroke of strokes) {
    drawStroke(ctx, stroke, color);
  }
}

/**
 * Export sketch as PNG data URL with transparent background (sketch only).
 * Redraws strokes onto a clean transparent canvas matching CSS size.
 */
export function exportSketchDataUrl(
  width: number,
  height: number,
  strokes: Stroke[],
  color: string
): string {
  const exportCanvas = document.createElement("canvas");
  const dpr = Math.max(window.devicePixelRatio || 1, 1);
  exportCanvas.width = Math.floor(width * dpr);
  exportCanvas.height = Math.floor(height * dpr);
  const ctx = exportCanvas.getContext("2d");
  if (!ctx) return "";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (const stroke of strokes) {
    drawStroke(ctx, stroke, color);
  }

  return exportCanvas.toDataURL("image/png");
}

export function downloadDataUrl(dataUrl: string, filename: string): void {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
