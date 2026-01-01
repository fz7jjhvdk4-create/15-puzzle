"use client";

interface GameStatsProps {
  moves: number;
  time: string;
}

export function GameStats({ moves, time }: GameStatsProps) {
  return (
    <div className="flex gap-8 text-neutral-300">
      <div className="text-center">
        <div className="text-xs uppercase tracking-wide text-neutral-500 mb-1">
          Drag
        </div>
        <div className="text-2xl font-mono tabular-nums">{moves}</div>
      </div>
      <div className="text-center">
        <div className="text-xs uppercase tracking-wide text-neutral-500 mb-1">
          Tid
        </div>
        <div className="text-2xl font-mono tabular-nums">{time}</div>
      </div>
    </div>
  );
}
