"use client";

import { AppRecord } from "./types";

const KEY = "hauzral.apps.v1";

export function loadApps(): AppRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AppRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveApps(apps: AppRecord[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(apps));
}

export function upsertApp(app: AppRecord) {
  const apps = loadApps();
  const idx = apps.findIndex((a) => a.id === app.id);
  if (idx >= 0) apps[idx] = app;
  else apps.unshift(app);
  saveApps(apps);
  return apps;
}

export function getApp(id: string): AppRecord | undefined {
  return loadApps().find((a) => a.id === id);
}

export function deleteApp(id: string) {
  const apps = loadApps().filter((a) => a.id !== id);
  saveApps(apps);
  return apps;
}

export function newId() {
  return Math.random().toString(36).slice(2, 9);
}
