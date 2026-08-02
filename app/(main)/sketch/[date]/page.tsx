"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import styled from "styled-components";
import Header from "@/app/components/Header";
import { useLocale } from "@/app/components/LocaleProvider";
import { useAppData } from "@/app/components/useAppData";
import { downloadDataUrl } from "@/utils/canvasUtils";
import {
  downloadFilename,
  formatLongDate,
  formatSketchTitle,
} from "@/utils/dateUtils";

const Page = styled.main`
  min-height: 100dvh;
  width: 100%;
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  padding-bottom: 2rem;
`;

const Content = styled.div`
  padding: 0.5rem 1.25rem 1.5rem;
`;

const DateLine = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 1rem;
`;

const ImageFrame = styled.div`
  width: 100%;
  border: 2px solid ${({ theme }) => theme.ink};
  border-radius: 12px;
  overflow: hidden;
  background: ${({ theme }) => theme.background};
`;

const SketchImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
`;

const Notes = styled.p`
  margin-top: 1.25rem;
  white-space: pre-wrap;
  line-height: 1.5;
  font-size: 1rem;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.75rem;
`;

const ActionButton = styled.button<{ $primary?: boolean }>`
  min-height: 2.75rem;
  padding: 0.55rem 1.1rem;
  border-radius: 999px;
  border: 2px solid ${({ theme }) => theme.ink};
  background: ${({ theme, $primary }) => ($primary ? theme.ink : "transparent")};
  color: ${({ theme, $primary }) => ($primary ? theme.background : theme.ink)};
  font-weight: 600;
  font-size: 0.9rem;
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0.55rem 1.1rem;
  border-radius: 999px;
  border: 2px solid ${({ theme }) => theme.ink};
  font-weight: 600;
  font-size: 0.9rem;
`;

const Message = styled.p`
  padding: 2rem 1.25rem;
  color: ${({ theme }) => theme.muted};
`;

function useHasHydrated() {
  return useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false
  );
}

export default function SketchDetailPage() {
  const params = useParams<{ date: string }>();
  const router = useRouter();
  const hydrated = useHasHydrated();
  const { t, localeTag } = useLocale();
  const dateKey = params.date;
  const data = useAppData();
  const validKey = Boolean(dateKey && /^\d{4}-\d{2}-\d{2}$/.test(dateKey));
  const sketch = validKey ? data.sketches[dateKey] ?? null : null;

  useEffect(() => {
    if (!hydrated) return;
    if (!validKey || !sketch) {
      router.replace("/");
    }
  }, [hydrated, validKey, sketch, router]);

  const handleDownload = () => {
    if (!sketch) return;
    downloadDataUrl(sketch.dataUrl, downloadFilename(dateKey));
  };

  if (!hydrated || !validKey || !sketch) {
    return (
      <Page>
        <Header showBrand title={t("sketch")} />
        <Message>{t("loadingSketch")}</Message>
      </Page>
    );
  }

  const longDate = formatLongDate(dateKey, localeTag);

  return (
    <Page>
      <Header
        showBrand={false}
        title={formatSketchTitle(sketch.timestamp, localeTag)}
      />
      <Content>
        <DateLine>{longDate}</DateLine>
        <ImageFrame>
          <SketchImage
            src={sketch.dataUrl}
            alt={t("sketchFrom", { date: longDate })}
          />
        </ImageFrame>
        {sketch.notes ? <Notes>{sketch.notes}</Notes> : null}
        <Actions>
          <ActionButton type="button" $primary onClick={handleDownload}>
            {t("downloadPng")}
          </ActionButton>
          <BackLink href="/">{t("back")}</BackLink>
        </Actions>
      </Content>
    </Page>
  );
}
