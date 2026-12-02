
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
    id: "reducer-store",
    title: "Centralize Mutations in BoardContext Reducer",
    track: "State",
    status: "Todo",
    notes: "Dispatch ADD_TASK, TOGGLE_TASK, and DELETE_TASK from any route.",
  },
];

export const TRACKS = ["All", "Routing", "Performance", "State"];