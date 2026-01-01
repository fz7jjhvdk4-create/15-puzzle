"use client";

import { Board as BoardType } from "@/lib/puzzle";
import { Tile } from "./Tile";

interface BoardProps {
  board: BoardType;
  onTileClick: (index: number) => void;
  canMove: (index: number) => boolean;
}

export function Board({ board, onTileClick, canMove }: BoardProps) {
  return (
    <div
      className="grid grid-cols-4 gap-2 p-3 rounded-lg bg-neutral-800"
      style={{ width: "min(360px, 90vw)" }}
    >
      {board.map((value, index) => (
        <Tile
          key={index}
          value={value}
          index={index}
          onClick={() => onTileClick(index)}
          canMove={canMove(index)}
        />
      ))}
    </div>
  );
}
