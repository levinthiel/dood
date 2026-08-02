"use client";

import styled from "styled-components";
import AddButton from "@/app/components/AddButton";
import Footer from "@/app/components/Footer";
import Grid from "@/app/components/Grid";
import Header from "@/app/components/Header";
import { useLocale } from "@/app/components/LocaleProvider";
import { useAppData } from "@/app/components/useAppData";
import {
  buildGridDates,
  getTodayKey,
  GRID_DAYS,
  isTodayInGrid,
  resolveGridStart,
} from "@/utils/dateUtils";

const Page = styled.main`
  min-height: 100dvh;
  width: 100%;
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
`;

export default function HomePage() {
  const data = useAppData();
  const { t } = useLocale();
  const todayKey = getTodayKey();
  const gridStart = resolveGridStart(data.startDate);
  const dates = buildGridDates(gridStart);
  const count = Object.keys(data.sketches).length;
  const showAdd =
    !data.sketches[todayKey] && isTodayInGrid(gridStart, todayKey);

  return (
    <Page>
      <Header
        counter={t("daysOfGrowth", { count, total: GRID_DAYS })}
      />
      <Grid dates={dates} sketches={data.sketches} todayKey={todayKey} />
      <Footer />
      <AddButton visible={showAdd} />
    </Page>
  );
}
