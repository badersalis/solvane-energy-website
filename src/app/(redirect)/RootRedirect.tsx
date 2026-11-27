"use client";

import { useEffect } from "react";

export function RootRedirect() {
  useEffect(() => {
    const fr = navigator.languages?.some((l) => l.toLowerCase().startsWith("fr"));
    window.location.replace(`${window.location.pathname.replace(/\/?$/, "/")}${fr ? "fr" : "en"}/`);
  }, []);
  return null;
}
