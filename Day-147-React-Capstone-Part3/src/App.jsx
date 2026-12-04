// src/App.jsx

import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import BoardLayout from "./layouts/BoardLayout";
import HomePage from "./pages/HomePage";
import TasksTabPage from "./pages/TasksTabPage";
import CreateTabPage from "./pages/CreateTabPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <>
      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/board" element={<BoardLayout />}>
            <Route index element={<TasksTabPage />} />
            <Route path="new" element={<CreateTabPage />} />
          </Route>

          <Route path="/board/:taskId" element={<TaskDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;