"use client";

interface TileProps {
  value: number | null;
  index: number;
  onClick: () => void;
  canMove: boolean;
}

export function Tile({ value, onClick, canMove }: TileProps) {
  if (value === null) {
    return <div className="aspect-square" />;
  }

  const isOdd = value % 2 === 1;

  return (
    <button
      onClick={onClick}
      disabled={!canMove}
      className={`
        aspect-square rounded-md text-2xl font-semibold
        transition-all duration-150 ease-out
        ${
          isOdd
            ? "bg-[#b84444] text-white"
            : "bg-[#e0e0e0] text-neutral-900"
        }
        ${
          canMove
            ? "cursor-pointer hover:scale-[1.03] hover:brightness-110 active:scale-[0.97]"
            : "cursor-default"
        }
        shadow-sm
      `}
      style={{
        boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
      }}
    >
      {value}
    </button>
  );
}
