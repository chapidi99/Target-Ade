"use client";

import { useEffect, useState } from "react";

type LoggedInPraxisProps = {
  className?: string;
};

export default function LoggedInPraxis({
  className,
}: LoggedInPraxisProps) {
  const [praxisId, setPraxisId] = useState<string | null>(null);

  useEffect(() => {
    async function loadSession() {
      try {
        const response = await fetch("/api/session");

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        setPraxisId(data.praxisId);
      } catch (error) {
        console.error("Session konnte nicht geladen werden:", error);
      }
    }

    loadSession();
  }, []);

  if (!praxisId) {
    return null;
  }

  return (
    <div
      className={
        className ??
        "text-sm font-medium text-slate-600"
      }
    >
      Angemeldet als: <span className="font-semibold">{praxisId}</span>
    </div>
  );
}