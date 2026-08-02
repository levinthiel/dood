"use client";

import styled from "styled-components";
import { resetAllSketches } from "@/utils/storage";

const FooterBar = styled.footer`
  padding: 2rem 1.25rem 6rem;
  text-align: center;
`;

const ResetButton = styled.button`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.danger};
  text-decoration: underline;
  text-underline-offset: 3px;
  padding: 0.5rem 0.75rem;
  min-height: 2.5rem;

  &:hover {
    opacity: 0.8;
  }
`;

export default function Footer() {
  const handleReset = () => {
    const confirmed = window.confirm(
      "Reset all sketches? This clears every doodle and restarts the 365-day grid from today. This cannot be undone."
    );
    if (!confirmed) return;
    resetAllSketches();
    window.location.href = "/";
  };

  return (
    <FooterBar>
      <ResetButton type="button" onClick={handleReset}>
        Reset All Sketches
      </ResetButton>
    </FooterBar>
  );
}
