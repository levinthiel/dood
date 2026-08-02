"use client";

import Link from "next/link";
import styled from "styled-components";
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

const EmptyDot = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 28%;
  height: 28%;
  border-radius: 50%;
  background: ${({ theme }) => theme.emptyDot};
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
  return (
    <Cell $isToday={isToday} data-date={dateKey} aria-label={dateKey}>
      {sketch ? (
        <SketchLink href={`/sketch/${dateKey}`} aria-label={`View sketch for ${dateKey}`}>
          <Thumb src={sketch.dataUrl} alt={`Sketch for ${dateKey}`} />
        </SketchLink>
      ) : (
        <EmptyDot aria-hidden="true" />
      )}
      {isToday ? <TodayMarker variant="triangle" /> : null}
    </Cell>
  );
}
