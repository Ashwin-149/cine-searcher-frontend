import { useState } from "react";

import { Typography } from "neetoui";

import HistoryItem from "./HistoryItem";

const HISTORY_ITEMS = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  title: "History item",
}));

const ViewHistory = () => {
  const [activeId, setActiveId] = useState(false);

  return (
    <div className="flex h-screen w-2/6 flex-col gap-2 border-l border-gray-200 bg-transparent px-4 py-6">
      <Typography
        className="text-slate-800 mb-4 text-center"
        style="h3"
        weight="bold"
      >
        View history
      </Typography>
      <div className="no-scrollbar flex flex-1 flex-col gap-2 overflow-y-auto overscroll-contain">
        {HISTORY_ITEMS.map(({ id, title }) => (
          <HistoryItem
            isActive={activeId === id}
            key={id}
            title={title}
            onClick={() => setActiveId(id)}
          />
        ))}
      </div>
    </div>
  );
};
export default ViewHistory;
