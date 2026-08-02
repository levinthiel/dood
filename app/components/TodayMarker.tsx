"use client";

import styled from "styled-components";
import { useLocale } from "@/app/components/LocaleProvider";

const Marker = styled.span`
  position: absolute;
  top: 0;
  right: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 10px 10px 0;
  border-color: transparent ${({ theme }) => theme.todayMarker} transparent transparent;
  pointer-events: none;
  z-index: 2;
`;

const Ring = styled.span`
  position: absolute;
  inset: 0;
  border: 2px solid ${({ theme }) => theme.todayMarker};
  border-radius: 4px;
  pointer-events: none;
  z-index: 1;
`;

interface TodayMarkerProps {
  variant?: "triangle" | "ring" | "both";
}

const SrOnly = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

export default function TodayMarker({ variant = "both" }: TodayMarkerProps) {
  const { t } = useLocale();

  return (
    <>
      {(variant === "ring" || variant === "both") && (
        <Ring aria-hidden="true" />
      )}
      {(variant === "triangle" || variant === "both") && (
        <Marker aria-hidden="true" />
      )}
      <SrOnly>{t("today")}</SrOnly>
    </>
  );
}
