import { APP_TIME_ZONE, TIME_LOCALE } from "@/constants/time";

export const formatTimeLabel = (value: Date): string =>
  new Intl.DateTimeFormat(TIME_LOCALE, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: APP_TIME_ZONE,
    timeZoneName: "short",
  }).format(value);
