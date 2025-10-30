import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { getNextCycle } from "../../utils/getNextCycle";
import { getNextCycleType } from "../../utils/getNextCycleType";

export function Tips() {
  const { state } = useTaskContext();

  const nextCycle = getNextCycle(state.currentCycle);
  const nextCycleType = getNextCycleType(nextCycle);

  const tipsForWhenActiveTask = {
    workTime: <span>Get focused {state.config.workTime}min</span>,
    shortBreakTime: <span>Rest for {state.config.shortBreakTime}min</span>,
    longBreakTime: <span>Long rest</span>,
  };

  const tipsForNoActiveTask = {
    workTime: <span>Next cycle is {state.config.workTime}min long</span>,
    shortBreakTime: (
      <span>Next rest is {state.config.shortBreakTime}min long</span>
    ),
    longBreakTime: <span>Next rest will be long</span>,
  };

  return (
    <>
      {state.activeTask && tipsForWhenActiveTask[state.activeTask.type]}
      {!state.activeTask && tipsForNoActiveTask[nextCycleType]}
    </>
  );
}
