import { useContext } from "react";
import { taskContext } from "./taskContext";

export const useTaskContext = () => useContext(taskContext);
