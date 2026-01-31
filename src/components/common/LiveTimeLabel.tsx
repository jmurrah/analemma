"use client";

import { useEffect, useState } from "react";
import { CLOCK_TICK_MS } from "@/constants/time";
import { formatTimeLabel } from "@/utils/date/formatTimeLabel";

type LiveTimeLabelProps = {
  initialLabel: string;
  className?: string;
};

export default function LiveTimeLabel({
  initialLabel,
  className,
}: LiveTimeLabelProps) {
  const [label, setLabel] = useState<string>(() => initialLabel);

  useEffect(() => {
    const updateLabel = () => setLabel(formatTimeLabel(new Date()));
    updateLabel();
    const intervalId = window.setInterval(updateLabel, CLOCK_TICK_MS);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {label}
    </span>
  );
}
