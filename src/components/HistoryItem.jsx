import classNames from "classnames";
import { Typography, Button } from "neetoui";

const HistoryItem = ({ title, isActive, onClick }) => (
  <Button
    style="text"
    type="button"
    className={classNames(
      "w-full shrink-0 justify-center rounded-lg px-4 py-1.5 transition-colors duration-150",
      {
        "bg-history-active-bg text-white shadow-sm": isActive,
        "text-slate-700 bg-history-bg": !isActive,
      }
    )}
    onClick={onClick}
  >
    <Typography style="body2">{title}</Typography>
  </Button>
);

export default HistoryItem;
