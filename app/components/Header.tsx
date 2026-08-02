"use client";

import { FiMoon, FiSun } from "react-icons/fi";
import styled from "styled-components";
import { useLocale } from "@/app/components/LocaleProvider";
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

const BrandRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-width: 0;
`;

const BrandMark = styled.img`
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  display: block;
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
  border: none;
  background: #1e3a8a;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;

  svg {
    transition: transform 0.25s ease;
  }

  &:hover svg {
    transform: rotate(25deg);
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
  const { t } = useLocale();

  return (
    <HeaderBar>
      <TitleBlock>
        {showBrand ? (
          <BrandRow>
            <BrandMark src="/Dood-D.svg" alt="" width={64} height={64} aria-hidden />
            <Brand>Dood</Brand>
          </BrandRow>
        ) : null}
        {!showBrand && title ? <PageTitle>{title}</PageTitle> : null}
        {counter ? <Subtitle>{counter}</Subtitle> : null}
      </TitleBlock>
      <ToggleButton
        type="button"
        onClick={toggleTheme}
        aria-label={
          mode === "light" ? t("switchToDark") : t("switchToLight")
        }
        title={mode === "light" ? t("darkMode") : t("lightMode")}
      >
        {mode === "light" ? <FiMoon aria-hidden /> : <FiSun aria-hidden />}
      </ToggleButton>
    </HeaderBar>
  );
}
