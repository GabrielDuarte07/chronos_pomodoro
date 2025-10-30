import { format } from "date-fns";

export function formatDate(timestamp: number) {
  const objDate = new Date(timestamp);
  return format(objDate, "dd/MM/yyyy HH:mm");
}
