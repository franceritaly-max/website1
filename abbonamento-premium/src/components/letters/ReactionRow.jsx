import { REACTIONS } from "../../data/reactions";

export default function ReactionRow({ value, onSelect, disabled }) {
  return (
    <div className="reaction-row" role="group" aria-label="Rispondi con un'emoji">
      {REACTIONS.map((emoji) => (
        <button
          key={emoji}
          type="button"
          className={`reaction-row__btn ${value === emoji ? "is-selected" : ""}`}
          onClick={() => onSelect(emoji)}
          disabled={disabled}
          tabIndex={disabled ? -1 : 0}
          aria-pressed={value === emoji}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}
