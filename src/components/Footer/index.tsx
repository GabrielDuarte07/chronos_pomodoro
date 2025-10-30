import { RouterLink } from "../RouterLink";
import styles from "./styles.module.css";

export function Footer() {
  return (
    <div className={styles.footer}>
      <RouterLink href="/">
        Understand how the pomodoro technique works 🍓
      </RouterLink>
      <RouterLink href="/about-pomodoro">
        Chronos Pomodoro &copy; {new Date().getFullYear()} - Developed with 💚
      </RouterLink>
    </div>
  );
}
