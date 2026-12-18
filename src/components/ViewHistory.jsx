import { useState } from "react";

import { Typography } from "neetoui";

import HistoryItem from "./HistoryItem";

const ViewHistory = ({ moviesInHistory }) => {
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
        {moviesInHistory.map(({ imdbID, Title }) => (
          <HistoryItem
            isActive={activeId === imdbID}
            key={imdbID}
            title={Title}
            onClick={() => setActiveId(imdbID)}
          />
        ))}
      </div>
    </div>
  );
};
export default ViewHistory;
