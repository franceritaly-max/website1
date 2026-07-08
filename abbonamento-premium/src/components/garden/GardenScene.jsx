import { useMemo, useRef } from "react";
import GardenVine from "./GardenVine";
import GardenFlowerNode from "./GardenFlowerNode";
import { computeFlowerPositions, buildVinePath, totalHeight } from "./vineLayout";

const COLORS = ["pink", "gold", "peach", "blue", "coral"];

export default function GardenScene({ milestones }) {
  const containerRef = useRef(null);
  const positions = useMemo(() => computeFlowerPositions(milestones.length), [milestones.length]);
  const height = useMemo(() => totalHeight(milestones.length), [milestones.length]);
  const d = useMemo(() => buildVinePath(positions), [positions]);

  return (
    <div ref={containerRef} className="garden-scene" style={{ height }}>
      <GardenVine containerRef={containerRef} d={d} height={height} />
      {milestones.map((m, i) => (
        <GardenFlowerNode
          key={m.id}
          x={positions[i].x}
          y={positions[i].y}
          color={COLORS[i % COLORS.length]}
          dormant={!m.unlocked}
          size={m.unlocked ? 150 + (i % 3) * 18 : 58}
          delay={Math.min(i * 0.08, 0.5)}
        />
      ))}
    </div>
  );
}
