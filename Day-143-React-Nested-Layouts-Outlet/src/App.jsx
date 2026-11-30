// src/App.jsx

import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import WorkspaceLayout from "./layouts/WorkspaceLayout";
import HomePage from "./pages/HomePage";
import OverviewTab from "./pages/OverviewTab";
import SettingsTab from "./pages/SettingsTab";

function App() {
  return (
    <>
      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/workspace" element={<WorkspaceLayout />}>
            <Route index element={<OverviewTab />} />
            <Route path="settings" element={<SettingsTab />} />
          </Route>
        </Routes>
      </main>
    </>
  );
}

export default App;