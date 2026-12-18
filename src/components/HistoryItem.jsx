import { useEffect, useRef } from "react";

import { Typography } from "neetoui";

const HistoryItem = ({ title, isActive }) => {
  const itemRef = useRef(null);

  useEffect(() => {
    if (isActive) {
      itemRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [isActive]);

  return (
    <div
      ref={itemRef}
      className={`w-full shrink-0 justify-center rounded-lg px-4 py-1.5 transition-colors duration-150 ${
        isActive
          ? "bg-history-active-bg text-white"
          : "text-slate-800 bg-history-bg"
      }`}
    >
      <Typography className="text-center" style="body2">
        {title}
      </Typography>
    </div>
  );
};
export default HistoryItem;
