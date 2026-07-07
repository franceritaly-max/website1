import FlowerStem from "./FlowerStem";

const COLORS = ["pink", "gold", "peach", "blue", "coral"];
const ROW_SIZE = 7;

export default function BouquetScene({ milestones, onOpen }) {
  const rows = [];
  for (let i = 0; i < milestones.length; i += ROW_SIZE) {
    rows.push(milestones.slice(i, i + ROW_SIZE));
  }

  return (
    <div className="bouquet-scene">
      <div className="bouquet-scene__stems">
        {rows.map((row, rowIndex) => {
          const spread = row.length > 1 ? 100 - rowIndex * 12 : 0;
          const baseLength = 130 + rowIndex * 34;

          return row.map((m, i) => {
            const globalIndex = rowIndex * ROW_SIZE + i;
            const t = row.length > 1 ? i / (row.length - 1) : 0.5;
            const angle = row.length > 1 ? -spread / 2 + spread * t : 0;
            const length = baseLength + (i % 2 === 0 ? 0 : 14);

            return (
              <FlowerStem
                key={m.id}
                angle={angle}
                length={length}
                color={COLORS[globalIndex % COLORS.length]}
                dormant={!m.unlocked}
                hasReply={Boolean(m.reply)}
                onClick={() => onOpen(m)}
                delay={Math.min(globalIndex * 0.06, 0.5)}
              />
            );
          });
        })}
      </div>
      <div className="bouquet-scene__ribbon" aria-hidden="true" />
      <p className="bouquet-scene__caption">
        {milestones.filter((m) => m.unlocked).length} fiori raccolti, uno per ogni 21 insieme
      </p>
    </div>
  );
}
