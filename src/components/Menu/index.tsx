import {
  HistoryIcon,
  HouseIcon,
  MoonIcon,
  SettingsIcon,
  SunIcon,
} from "lucide-react";
import styles from "./styles.module.css";
import { useEffect, useState, type MouseEvent } from "react";
import { RouterLink } from "../RouterLink";

export type AvailableThemes = "light" | "dark";

export function Menu() {
  const [theme, setTheme] = useState<AvailableThemes>(() => {
    const theme = (localStorage.getItem("theme") as AvailableThemes) || "dark";
    return theme;
  });

  const changeThemeIcons = {
    dark: <SunIcon />,
    light: <MoonIcon />,
  };

  function handleThemeChange(event: MouseEvent) {
    event.preventDefault();

    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className={styles.menu}>
      <RouterLink
        href="/"
        className={styles.menuLink}
        aria-label="Ir para home"
        title="Ir para home"
      >
        <HouseIcon />
      </RouterLink>
      <RouterLink
        href="/history"
        className={styles.menuLink}
        aria-label="Ver histórico"
        title="Ver histórico"
      >
        <HistoryIcon />
      </RouterLink>
      <RouterLink
        href="/settings"
        className={styles.menuLink}
        aria-label="Abrir configurações"
        title="Abrir configurações"
      >
        <SettingsIcon />
      </RouterLink>
      <a
        href="#"
        className={styles.menuLink}
        aria-label="Mudar tema"
        title="Mudar tema"
        onClick={handleThemeChange}
      >
        {changeThemeIcons[theme]}
      </a>
    </div>
  );
}
