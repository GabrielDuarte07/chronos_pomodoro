import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { getNextCycle } from "../../utils/getNextCycle";
import { getNextCycleType } from "../../utils/getNextCycleType";
import styles from "./styles.module.css";

export function Cycles() {
  const { state } = useTaskContext();
  const cyleSteps = Array.from({ length: state.currentCycle });

  const cycleDescriptionMap = {
    workTime: "focus",
    shortBreakTime: "short break",
    longBreakTime: "long break",
  };

  return (
    <div className={styles.cycles}>
      <span>Cycles: </span>
      <div className={styles.cycleDots}>
        {cyleSteps.map((_, index) => {
          const nextCycle = getNextCycle(index);
          const nextCycleType = getNextCycleType(nextCycle);
          return (
            <span
              key={`${nextCycleType}_${nextCycle}`}
              className={`${styles.cycleDot} ${styles[nextCycleType]}`}
              aria-label={`${cycleDescriptionMap[nextCycleType]} cycle indicator`}
              title={`${cycleDescriptionMap[nextCycleType]} cycle indicator`}
            ></span>
          );
        })}
      </div>
    </div>
  );
}
