"use client";

import Link from "next/link";
import { MdCircle } from "react-icons/md";
import styled from "styled-components";
import { useLocale } from "@/app/components/LocaleProvider";
import TodayMarker from "@/app/components/TodayMarker";
import type { Sketch } from "@/utils/storage";

const Cell = styled.div<{ $isToday: boolean }>`
  position: relative;
  aspect-ratio: 1;
  width: 100%;
  border-radius: 4px;
  overflow: hidden;
  background: ${({ theme }) => theme.surface};
`;

const EmptyDot = styled(MdCircle)`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 14%;
  height: 14%;
  color: #1e3a8a;
  transform: translate(-50%, -50%);
`;

const Thumb = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: ${({ theme }) => theme.background};
`;

const SketchLink = styled(Link)`
  display: block;
  width: 100%;
  height: 100%;

  &:focus-visible {
    outline-offset: -2px;
  }
`;

interface SketchCardProps {
  dateKey: string;
  sketch: Sketch | null;
  isToday: boolean;
}

export default function SketchCard({ dateKey, sketch, isToday }: SketchCardProps) {
  const { t } = useLocale();

  return (
    <Cell $isToday={isToday} data-date={dateKey} aria-label={dateKey}>
      {sketch ? (
        <SketchLink
          href={`/sketch/${dateKey}`}
          aria-label={t("viewSketch", { date: dateKey })}
        >
          <Thumb
            src={sketch.dataUrl}
            alt={t("sketchAlt", { date: dateKey })}
          />
        </SketchLink>
      ) : isToday ? (
        <SketchLink href="/create" aria-label={t("createTodaySketch")}>
          <EmptyDot aria-hidden />
        </SketchLink>
      ) : (
        <EmptyDot aria-hidden />
      )}
      {isToday ? <TodayMarker variant="triangle" /> : null}
    </Cell>
  );
}
