import styles from "./styles.module.css";
import type { ComponentProps, ReactNode } from "react";

type DefaultButtonProps = ComponentProps<"button"> & {
  icon: ReactNode;
  color?: "green" | "red";
};

export function DefaultButton({
  icon,
  color = "green",
  ...rest
}: DefaultButtonProps) {
  return (
    <>
      <button className={`${styles.button} ${styles[color]}`} {...rest}>
        {icon}
      </button>
    </>
  );
}
