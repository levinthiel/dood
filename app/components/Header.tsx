"use client";

import styled from "styled-components";
import { useThemeMode } from "@/app/components/ThemeProvider";

const HeaderBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem 0.75rem;
  position: sticky;
  top: 0;
  z-index: 20;
  background: ${({ theme }) => theme.background};
`;

const Brand = styled.h1`
  font-family: ${({ theme }) => theme.fontTitle};
  font-size: 2rem;
  font-weight: 400;
  letter-spacing: 0.02em;
  line-height: 1;
`;

const PageTitle = styled.h1`
  font-family: ${({ theme }) => theme.fontTitle};
  font-size: 1.75rem;
  font-weight: 400;
  letter-spacing: 0.02em;
  line-height: 1.15;
`;

const Subtitle = styled.p`
  margin-top: 0.35rem;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.muted};
`;

const TitleBlock = styled.div`
  min-width: 0;
`;

const ToggleButton = styled.button`
  flex-shrink: 0;
  min-width: 2.75rem;
  min-height: 2.75rem;
  border-radius: 999px;
  border: 2px solid ${({ theme }) => theme.ink};
  color: ${({ theme }) => theme.ink};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.ink};
    color: ${({ theme }) => theme.background};
  }
`;

interface HeaderProps {
  counter?: string;
  showBrand?: boolean;
  title?: string;
}

export default function Header({
  counter,
  showBrand = true,
  title,
}: HeaderProps) {
  const { mode, toggleTheme } = useThemeMode();

  return (
    <HeaderBar>
      <TitleBlock>
        {showBrand ? <Brand>Dood</Brand> : null}
        {!showBrand && title ? <PageTitle>{title}</PageTitle> : null}
        {counter ? <Subtitle>{counter}</Subtitle> : null}
      </TitleBlock>
      <ToggleButton
        type="button"
        onClick={toggleTheme}
        aria-label={
          mode === "light" ? "Switch to dark mode" : "Switch to light mode"
        }
        title={mode === "light" ? "Dark mode" : "Light mode"}
      >
        {mode === "light" ? "Dark" : "Light"}
      </ToggleButton>
    </HeaderBar>
  );
}
