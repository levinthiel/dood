"use client";

import styled from "styled-components";

const HeaderBar = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 1rem 1.25rem 0.75rem;
  position: sticky;
  top: 0;
  z-index: 20;
  background: ${({ theme }) => theme.background};
  text-align: center;
`;

const BrandRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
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
  font-size: 0.85rem;
  color: ${({ theme }) => theme.muted};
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
  return (
    <HeaderBar>
      {showBrand ? (
        <BrandRow>
          <BrandMark src="/Dood-D.svg" alt="" width={64} height={64} aria-hidden />
          <Brand>Dood</Brand>
        </BrandRow>
      ) : null}
      {!showBrand && title ? <PageTitle>{title}</PageTitle> : null}
      {counter ? <Subtitle>{counter}</Subtitle> : null}
    </HeaderBar>
  );
}
