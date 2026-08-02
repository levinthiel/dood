"use client";

import styled from "styled-components";
import { useLocale } from "@/app/components/LocaleProvider";
import { resetAllSketches } from "@/utils/storage";

const FooterBar = styled.footer`
  padding: 2rem 1.25rem 6rem;
  text-align: center;
`;

const ResetButton = styled.button`
  font-family: ${({ theme }) => theme.fontTitle};
  font-size: 1rem;
  font-weight: 400;
  letter-spacing: 1px;
  color: #fff;
  background: #1e3a8a;
  border: none;
  border-radius: 999px;
  padding: 0.65rem 1.35rem;
  min-height: 2.5rem;

  &:hover {
    opacity: 0.9;
  }
`;

export default function Footer() {
  const { t } = useLocale();

  const handleReset = () => {
    const confirmed = window.confirm(t("resetConfirm"));
    if (!confirmed) return;
    resetAllSketches();
    window.location.href = "/";
  };

  return (
    <FooterBar>
      <ResetButton type="button" onClick={handleReset}>
        {t("resetAll")}
      </ResetButton>
    </FooterBar>
  );
}
