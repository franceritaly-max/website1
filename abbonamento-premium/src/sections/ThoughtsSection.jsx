import ThoughtsCapsule from "../components/thoughts/ThoughtsCapsule";
import "../styles/thoughts.css";

export default function ThoughtsSection() {
  return (
    <section className="scroll-section thoughts">
      <p className="thoughts__eyebrow">Solo per voi due</p>
      <h2 className="thoughts__title">La Capsula dei Pensieri</h2>
      <p className="thoughts__subtitle">
        Scrivine uno tuo, e se ne apre subito uno segreto di Francesco.
      </p>

      <ThoughtsCapsule />
    </section>
  );
}
