import {
  DEFAULT_SETTINGS,
  STORAGE_KEYS
} from "../config/appConfig";

import { getStoredData } from "./storage";

// Retrieve saved timezone

export function getSavedTimezone() {

  const settings = getStoredData(
    STORAGE_KEYS.SETTINGS,
    DEFAULT_SETTINGS
  );

  return settings?.timezone ||
    DEFAULT_SETTINGS.timezone;
}

// Format date and time

export function formatDateTime(value) {

  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Invalid date";
  }

  const options = {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  };

  try {

    return date.toLocaleString("en-IN", {
      ...options,
      timeZone: getSavedTimezone()
    });

  } catch {

    return date.toLocaleString("en-IN", {
      ...options,
      timeZone: DEFAULT_SETTINGS.timezone
    });

  }
}