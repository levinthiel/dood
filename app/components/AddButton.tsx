"use client";

import Link from "next/link";
import { FiPlus } from "react-icons/fi";
import styled from "styled-components";
import { useLocale } from "@/app/components/LocaleProvider";

const Fab = styled(Link)`
  position: fixed;
  left: 50%;
  bottom: 1.5rem;
  transform: translateX(-50%);
  z-index: 30;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.ink};
  color: ${({ theme }) => theme.background};
  font-size: 1.65rem;
  line-height: 1;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  transition: transform 0.15s ease, opacity 0.15s ease;

  &:hover {
    transform: translateX(-50%) scale(1.05);
  }

  &:active {
    transform: translateX(-50%) scale(0.97);
  }
`;

interface AddButtonProps {
  visible: boolean;
}

export default function AddButton({ visible }: AddButtonProps) {
  const { t } = useLocale();
  if (!visible) return null;

  return (
    <Fab href="/create" aria-label={t("createTodaySketch")}>
      <FiPlus aria-hidden />
    </Fab>
  );
}
