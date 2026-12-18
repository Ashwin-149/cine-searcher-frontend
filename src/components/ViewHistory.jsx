import { Typography } from "neetoui";

const ViewHistory = () => (
  <div className="flex min-h-screen w-2/6 flex-col gap-2 border-l border-gray-200 bg-transparent px-4 py-6">
    <Typography
      className="text-slate-800 mb-4 text-center"
      style="h3"
      weight="semibold"
    >
      View history
    </Typography>
    <div className="text-slate-700 rounded-lg bg-history-bg px-4 py-1.5 text-center">
      <Typography style="body2">History item</Typography>
    </div>
    <div className="text-slate-700 rounded-lg bg-history-bg px-4 py-1.5 text-center">
      <Typography style="body2">History item</Typography>
    </div>
    <div className="rounded-lg bg-history-active-bg px-4 py-1.5 text-center text-white shadow-sm">
      <Typography style="body2">History item</Typography>
    </div>
    <div className="text-slate-700 rounded-lg bg-history-bg px-4 py-1.5 text-center">
      <Typography style="body2">History item</Typography>
    </div>
    <div className="text-slate-700 rounded-lg bg-history-bg px-4 py-1.5 text-center">
      <Typography style="body2">History item</Typography>
    </div>
    <div className="text-slate-700 rounded-lg bg-history-bg px-4 py-1.5 text-center">
      <Typography style="body2">History item</Typography>
    </div>
  </div>
);

export default ViewHistory;
