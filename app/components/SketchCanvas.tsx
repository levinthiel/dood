"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { FiRotateCcw, FiX } from "react-icons/fi";
import styled from "styled-components";
import { useLocale } from "@/app/components/LocaleProvider";
import { useThemeMode } from "@/app/components/ThemeProvider";
import {
  BRUSH_WIDTH,
  drawStroke,
  exportSketchDataUrl,
  getCanvasPoint,
  redrawAll,
  resizeCanvas,
  type Stroke,
} from "@/utils/canvasUtils";
import {
  formatSketchTitle,
  getTodayKey,
  isTodayInGrid,
  resolveGridStart,
} from "@/utils/dateUtils";
import { getSketch, getStartDate, saveSketch } from "@/utils/storage";

const Shell = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  width: 100%;
`;

const TopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 1rem 1.25rem 0.75rem;
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fontTitle};
  font-size: 1.6rem;
  font-weight: 400;
  line-height: 1.1;
  flex: 1;
  min-width: 0;
`;

const ToolRow = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-shrink: 0;
`;

const ToolButton = styled.button<{ $primary?: boolean; $icon?: boolean }>`
  min-height: 2.5rem;
  min-width: ${({ $icon }) => ($icon ? "2.5rem" : "auto")};
  padding: ${({ $icon }) => ($icon ? "0.45rem" : "0.45rem 0.9rem")};
  border-radius: 999px;
  border: 2px solid ${({ theme }) => theme.ink};
  background: ${({ theme, $primary }) => ($primary ? theme.ink : "transparent")};
  color: ${({ theme, $primary }) => ($primary ? theme.background : theme.ink)};
  font-size: ${({ $icon }) => ($icon ? "1.05rem" : "0.85rem")};
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
`;

const IconButton = styled.button`
  min-width: 2.5rem;
  min-height: 2.5rem;
  border-radius: 999px;
  border: none;
  background: #1e3a8a;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;

  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
`;

const CanvasWrap = styled.div`
  aspect-ratio: 1;
  width: calc(100% - 2rem);
  max-width: 100%;
  margin: 0 1rem;
  border: 2px solid ${({ theme }) => theme.ink};
  border-radius: 12px;
  overflow: hidden;
  touch-action: none;
  background: ${({ theme }) => theme.background};
  flex-shrink: 0;
`;

const Canvas = styled.canvas`
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: crosshair;
`;

const NotesArea = styled.div`
  padding: 1rem 1.25rem 1.5rem;
`;

const NotesLabel = styled.label`
  display: block;
  font-size: 0.8rem;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 0.4rem;
`;

const NotesInput = styled.textarea`
  width: 100%;
  min-height: 4.5rem;
  resize: vertical;
  border: 2px solid ${({ theme }) => theme.ink};
  border-radius: 10px;
  background: transparent;
  padding: 0.75rem;
  color: ${({ theme }) => theme.ink};

  &::placeholder {
    color: ${({ theme }) => theme.muted};
  }
`;

const ErrorText = styled.p`
  margin-top: 0.75rem;
  color: ${({ theme }) => theme.danger};
  font-size: 0.85rem;
`;

export default function SketchCanvas() {
  const router = useRouter();
  const { theme } = useThemeMode();
  const { t, localeTag } = useLocale();
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const drawingRef = useRef(false);
  const activePointerId = useRef<number | null>(null);
  const [strokeCount, setStrokeCount] = useState(0);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState(() => formatSketchTitle(Date.now()));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setTitle(formatSketchTitle(Date.now(), localeTag));
  }, [localeTag]);

  const syncCanvasSize = useCallback(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const { width, height } = wrap.getBoundingClientRect();
    if (width <= 0 || height <= 0) return;
    resizeCanvas(canvas, width, height);
    redrawAll(canvas, strokesRef.current, theme.ink, theme.background);
  }, [theme.background, theme.ink]);

  useEffect(() => {
    const todayKey = getTodayKey();
    const gridStart = resolveGridStart(getStartDate());
    if (getSketch(todayKey) || !isTodayInGrid(gridStart, todayKey)) {
      router.replace("/");
    }
  }, [router]);

  useEffect(() => {
    syncCanvasSize();
    const wrap = wrapRef.current;
    if (!wrap) return;

    const observer = new ResizeObserver(() => {
      syncCanvasSize();
    });
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [syncCanvasSize]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    redrawAll(canvas, strokesRef.current, theme.ink, theme.background);
  }, [theme.background, theme.ink]);

  const beginStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType === "touch" && activePointerId.current !== null) {
      return;
    }
    if (drawingRef.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    activePointerId.current = event.pointerId;
    drawingRef.current = true;

    const point = getCanvasPoint(canvas, event.clientX, event.clientY);
    const stroke: Stroke = { points: [point] };
    strokesRef.current = [...strokesRef.current, stroke];
    setStrokeCount(strokesRef.current.length);

    const ctx = canvas.getContext("2d");
    if (ctx) drawStroke(ctx, stroke, theme.ink);
  };

  const moveStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    if (activePointerId.current !== event.pointerId) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    event.preventDefault();
    const point = getCanvasPoint(canvas, event.clientX, event.clientY);
    const strokes = strokesRef.current;
    const current = strokes[strokes.length - 1];
    if (!current) return;

    current.points.push(point);
    const ctx = canvas.getContext("2d");
    if (!ctx || current.points.length < 2) return;

    const prev = current.points[current.points.length - 2];
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = BRUSH_WIDTH;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
  };

  const endStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (activePointerId.current !== event.pointerId) return;
    drawingRef.current = false;
    activePointerId.current = null;
    try {
      canvasRef.current?.releasePointerCapture(event.pointerId);
    } catch {
      // ignore
    }
  };

  const handleUndo = () => {
    if (strokesRef.current.length === 0) return;
    strokesRef.current = strokesRef.current.slice(0, -1);
    setStrokeCount(strokesRef.current.length);
    const canvas = canvasRef.current;
    if (canvas) {
      redrawAll(canvas, strokesRef.current, theme.ink, theme.background);
    }
  };

  const handleSave = () => {
    if (strokeCount === 0 || saving) return;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    setSaving(true);
    setError(null);

    try {
      const { width, height } = wrap.getBoundingClientRect();
      const dataUrl = exportSketchDataUrl(
        width,
        height,
        strokesRef.current,
        theme.ink
      );
      if (!dataUrl) throw new Error(t("exportError"));

      const dateKey = getTodayKey();
      saveSketch(dateKey, {
        dataUrl,
        notes: notes.trim(),
        timestamp: Date.now(),
      });
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("saveError"));
      setSaving(false);
    }
  };

  return (
    <Shell>
      <TopBar>
        <Title>{title}</Title>
        <ToolRow>
          <IconButton
            type="button"
            onClick={() => router.push("/")}
            aria-label={t("goHome")}
            disabled={saving}
          >
            <FiX aria-hidden />
          </IconButton>
          <IconButton
            type="button"
            onClick={handleUndo}
            disabled={strokeCount === 0 || saving}
            aria-label={t("undoAria")}
          >
            <FiRotateCcw aria-hidden />
          </IconButton>
          <ToolButton
            type="button"
            $primary
            onClick={handleSave}
            disabled={strokeCount === 0 || saving}
            aria-label={t("saveAria")}
          >
            {saving ? t("saving") : t("save")}
          </ToolButton>
        </ToolRow>
      </TopBar>

      <CanvasWrap ref={wrapRef}>
        <Canvas
          ref={canvasRef}
          onPointerDown={beginStroke}
          onPointerMove={moveStroke}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
          onPointerLeave={endStroke}
          aria-label={t("drawingCanvas")}
        />
      </CanvasWrap>

      <NotesArea>
        <NotesLabel htmlFor="sketch-notes">{t("notesOptional")}</NotesLabel>
        <NotesInput
          id="sketch-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t("notesPlaceholder")}
          maxLength={500}
          disabled={saving}
        />
        {error ? <ErrorText role="alert">{error}</ErrorText> : null}
      </NotesArea>
    </Shell>
  );
}
