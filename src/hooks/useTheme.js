import { useCallback, useState } from "react";

const STORAGE_KEY = "imlk-theme";

// مقدار اولیه را اسکریپت داخل index.html روی <html> گذاشته است
const getInitialTheme = () => document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ذخیره‌سازی در دسترس نیست؛ فقط برای همین بازدید اعمال می‌شود */
      }
      return next;
    });
  }, []);

  return [theme, toggleTheme];
}
