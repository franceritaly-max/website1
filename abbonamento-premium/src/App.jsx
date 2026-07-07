import { HashRouter, Routes, Route } from "react-router-dom";
import CheckpointPage from "./pages/CheckpointPage";
import HubPage from "./pages/HubPage";
import GardenPage from "./pages/GardenPage";
import ConnectionsPage from "./pages/ConnectionsPage";
import RequireUnlock from "./components/RequireUnlock";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<CheckpointPage />} />
        <Route element={<RequireUnlock />}>
          <Route path="/hub" element={<HubPage />} />
          <Route path="/giardino" element={<GardenPage />} />
          <Route path="/connessioni" element={<ConnectionsPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
