import { Link } from "react-router-dom";
import MaxibonButton from "../components/connections/MaxibonButton";
import ExcuseGenerator from "../components/connections/ExcuseGenerator";
import PostItBoard from "../components/connections/PostItBoard";
import "./connections.css";

export default function ConnectionsPage() {
  return (
    <div className="connections">
      <div className="connections__header">
        <p className="connections__eyebrow">La Scatola delle Connessioni</p>
        <h1 className="connections__title">Giochi & inside jokes</h1>
      </div>

      <div className="connections__grid">
        <MaxibonButton />
        <ExcuseGenerator />
        <PostItBoard />
      </div>

      <Link to="/hub" className="connections__back">
        ← Torna alla panchina
      </Link>
    </div>
  );
}
