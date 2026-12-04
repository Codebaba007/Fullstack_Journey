export const SEED_TASKS = [
  {
    id: "router-outlet",
    title: "Verify Nested Layouts & Outlet Tabs",
    track: "Routing",
    status: "Done",
    notes: "Ensure /board renders TasksTabPage by default and /board/new opens CreateTabPage.",
  },
  {
    id: "params-detail",
    title: "Inspect Dynamic Task Route with useParams",
    track: "Routing",
    status: "In Progress",
    notes: "Test /board/:taskId lookup and handle unknown IDs cleanly.",
  },
  {
    id: "memo-metrics",
    title: "Keep Board Metrics Memoized Across Renders",
    track: "Performance",
    status: "In Progress",
    notes: "Cache derived counts with useMemo and memoize BoardStatsCard with React.memo.",
  },
  {
    id: "local-storage-sync",
    title: "Persist Tasks to localStorage Automatically",
    track: "State",
    status: "Todo",
    notes: "Save tasks whenever state changes and restore them cleanly on page reload.",
  },
];

export const TRACKS = ["All", "Routing", "Performance", "State"];
export const STATUSES = ["All", "Todo", "In Progress", "Done"];