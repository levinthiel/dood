"use client";

import styled from "styled-components";
import SketchCard from "@/app/components/SketchCard";
import { useLocale } from "@/app/components/LocaleProvider";
import { GRID_COLUMNS } from "@/utils/dateUtils";
import type { Sketch } from "@/utils/storage";

const GridWrap = styled.div`
  display: grid;
  grid-template-columns: repeat(${GRID_COLUMNS}, minmax(0, 1fr));
  gap: 4px;
  padding: 0.5rem 1rem 1rem;
  width: 100%;
`;

interface GridProps {
  dates: string[];
  sketches: Record<string, Sketch>;
  todayKey: string;
}

export default function Grid({ dates, sketches, todayKey }: GridProps) {
  const { t } = useLocale();

  return (
    <GridWrap role="list" aria-label={t("sketchGrid")}>
      {dates.map((dateKey) => (
        <div key={dateKey} role="listitem">
          <SketchCard
            dateKey={dateKey}
            sketch={sketches[dateKey] ?? null}
            isToday={dateKey === todayKey}
          />
        </div>
      ))}
    </GridWrap>
  );
}
