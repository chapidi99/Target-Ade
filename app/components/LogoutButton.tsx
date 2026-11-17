"use client";

import { Power } from "lucide-react";

type LogoutButtonProps = {
  className?: string;
};

export default function LogoutButton({
  className,
}: LogoutButtonProps) {
  async function handleLogout() {
    await fetch("/api/logout", {
      method: "POST",
    });

    window.location.href = "/login";
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      title="Abmelden"
      aria-label="Abmelden"
      className={
        className ??
        "inline-flex items-center justify-center rounded-xl border border-slate-300 px-3 py-2 text-slate-700 hover:bg-slate-100"
      }
    >
      <Power className="h-5 w-5" />
    </button>
  );
}