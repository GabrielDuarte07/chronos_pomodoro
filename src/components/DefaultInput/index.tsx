import styles from "./styles.module.css";
import type { ComponentProps } from "react";

type DefaultInputProps = ComponentProps<"input"> & {
  labelText: string;
  id: string;
};

export function DefaultInput({ id, labelText, ...rest }: DefaultInputProps) {
  return (
    <>
      <label htmlFor={id}>{labelText}</label>
      <input className={styles.input} {...rest} id={id} />
    </>
  );
}
