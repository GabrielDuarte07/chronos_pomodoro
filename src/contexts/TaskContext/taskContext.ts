import { createContext, type Dispatch } from "react";
import type { TaskStateModel } from "../../models/TaskStateModel";
import { initialTaskState } from "./initialTaskState";
import type { TaskActionModel } from "./taskActions";

type TaskContextProps = {
  state: TaskStateModel;
  dispatch: Dispatch<TaskActionModel>;
};

const initialContextValues = {
  state: initialTaskState,
  dispatch: () => {},
};

export const taskContext =
  createContext<TaskContextProps>(initialContextValues);
