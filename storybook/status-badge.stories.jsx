import { readyColor, StatusBadge, waitingColor } from "../fixtures/StatusBadge.jsx";

export default {
  title: "Status badge",
  component: StatusBadge,
  parameters: { layout: "centered" },
};

export const Ready = { args: { children: "Ready for review", color: readyColor } };
export const Waiting = { args: { children: "Waiting for screenshots", color: waitingColor } };
