import { PlayCircleIcon, StopCircleIcon } from "lucide-react";
import { Cycles } from "../Cycles";
import { DefaultButton } from "../DefaultButton";
import { DefaultInput } from "../DefaultInput";
import { useState, type FormEvent } from "react";
import type { TaskModel } from "../../models/TaskModel";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { getNextCycle } from "../../utils/getNextCycle";
import { getNextCycleType } from "../../utils/getNextCycleType";
import { TaskActionTypes } from "../../contexts/TaskContext/taskActions";
import { Tips } from "../Tips";
import { showMessage } from "../../adapters/showMessage";

export function MainForm() {
  const { state, dispatch } = useTaskContext();
  const [task, setTask] = useState("");
  const lastTaskName = state.tasks[state.tasks.length - 1]?.name || "";

  const nextCycle = getNextCycle(state.currentCycle);
  const nextCycleType = getNextCycleType(nextCycle);

  function handleNewTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    showMessage.dismiss();

    const taskValue = task.trim();

    if (!taskValue) {
      showMessage.warn("Type the task name");
      return;
    }

    const newTask: TaskModel = {
      id: Date.now().toString(),
      startDate: Date.now(),
      name: task,
      duration: state.config[nextCycleType],
      type: nextCycleType,
      completeDate: null,
      interruptDate: null,
    };

    dispatch({ type: TaskActionTypes.START_TASK, payload: newTask });

    showMessage.success("Task initialized");
  }

  function handleInterruptTask() {
    showMessage.dismiss();
    showMessage.error("Task interrupted");
    dispatch({ type: TaskActionTypes.INTERRUPT_TASK });
  }

  return (
    <form onSubmit={handleNewTask} className="form">
      <h1>{task}</h1>
      <div className="formRow">
        <DefaultInput
          id="meuInput"
          labelText="task"
          type="text"
          placeholder="type something"
          defaultValue={lastTaskName}
          onChange={(event) => setTask(event.target.value)}
          disabled={!!state.activeTask}
        />
      </div>

      <div className="formRow">
        <Tips />
      </div>

      {state.currentCycle > 0 && (
        <div className="formRow">
          <Cycles />
        </div>
      )}

      <div className="formRow">
        {!state.activeTask ? (
          <DefaultButton
            type="submit"
            aria-label="Start new task"
            title="Start new Task"
            icon={<PlayCircleIcon />}
            color="green"
            key="submit_button"
          />
        ) : (
          <DefaultButton
            type="button"
            aria-label="Stop current task"
            title="Stop current task"
            icon={<StopCircleIcon />}
            onClick={handleInterruptTask}
            color="red"
            key="regular_button"
          />
        )}
      </div>
    </form>
  );
}
