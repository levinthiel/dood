"use client";

import { useSyncExternalStore } from "react";
import {
  getSketch,
  loadAppData,
  type AppData,
  type Sketch,
} from "@/utils/storage";

const STORE_EVENT = "dood-storage";

const SERVER_SNAPSHOT: AppData = Object.freeze({
  sketches: {},
  startDate: null,
});

let clientSnapshot: AppData = SERVER_SNAPSHOT;
let hasReadClient = false;

function readClientSnapshot(): AppData {
  if (!hasReadClient) {
    clientSnapshot = loadAppData();
    hasReadClient = true;
  }
  return clientSnapshot;
}

function refreshClientSnapshot(): void {
  clientSnapshot = loadAppData();
  hasReadClient = true;
}

function emitStoreChange() {
  if (typeof window === "undefined") return;
  refreshClientSnapshot();
  window.dispatchEvent(new Event(STORE_EVENT));
}

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => undefined;

  refreshClientSnapshot();

  const handleChange = () => {
    refreshClientSnapshot();
    onStoreChange();
  };

  window.addEventListener("storage", handleChange);
  window.addEventListener(STORE_EVENT, handleChange);
  return () => {
    window.removeEventListener("storage", handleChange);
    window.removeEventListener(STORE_EVENT, handleChange);
  };
}

function getClientSnapshot(): AppData {
  return readClientSnapshot();
}

function getServerSnapshot(): AppData {
  return SERVER_SNAPSHOT;
}

export function useAppData(): AppData {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}

export function useSketch(dateKey: string): Sketch | null {
  const data = useAppData();
  return data.sketches[dateKey] ?? null;
}

export function notifyStorageChange() {
  emitStoreChange();
}

export { getSketch };
