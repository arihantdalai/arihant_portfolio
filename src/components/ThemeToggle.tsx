"use client";

import { useSyncExternalStore } from "react";
import { ToggleButton, useTheme } from "@once-ui-system/core";

function subscribeThemeChange(callback: () => void) {
  if (typeof document === "undefined") {
    return () => {};
  }

  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  return () => observer.disconnect();
}

function getThemeSnapshot() {
  if (typeof document === "undefined") {
    return "light";
  }

  return document.documentElement.getAttribute("data-theme") || "light";
}

function getServerThemeSnapshot() {
  return "light";
}

type ThemeToggleProps = {
  size?: "s" | "m" | "l";
  className?: string;
};

export const ThemeToggle = ({ size = "m", className }: ThemeToggleProps) => {
  const { setTheme } = useTheme();
  const currentTheme = useSyncExternalStore(
    subscribeThemeChange,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const icon = currentTheme === "dark" ? "light" : "dark";
  const nextTheme = currentTheme === "light" ? "dark" : "light";

  return (
    <ToggleButton
      prefixIcon={icon}
      size={size}
      className={className}
      onClick={() => setTheme(nextTheme)}
      aria-label={`Switch to ${nextTheme} mode`}
    />
  );
};
