import { Navigate, Outlet } from "react-router-dom";
import { useSessionStorage } from "../hooks/useSessionStorage";
import { SESSION_STORAGE_KEY } from "../config/appConfig";

// Il resto dell'app resta al sicuro dietro il Checkpoint: senza PIN
// corretto in questa sessione del browser, si torna al telescopio.
export default function RequireUnlock() {
  const [unlocked] = useSessionStorage(SESSION_STORAGE_KEY, false);
  return unlocked ? <Outlet /> : <Navigate to="/" replace />;
}
